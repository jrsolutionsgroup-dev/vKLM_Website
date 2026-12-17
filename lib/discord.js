// Discord integration: OAuth2 login + bot (REST only) to read and change member roles.
// The bot does not need to be "online": it only uses the Discord REST API with its token.
const store = require('./store');

const API = 'https://discord.com/api/v10';
const cfg = () => ({
  clientId: process.env.DISCORD_CLIENT_ID,
  clientSecret: process.env.DISCORD_CLIENT_SECRET,
  redirectUri: process.env.DISCORD_REDIRECT_URI,
  botToken: process.env.DISCORD_BOT_TOKEN,
  guildId: process.env.DISCORD_GUILD_ID,
});

// App role -> Discord role id (from .env)
function roleMap() {
  return {
    exec: process.env.ROLE_EXECUTIVE_STAFF,
    academy: process.env.ROLE_ACADEMY,
    sfi: process.env.ROLE_SENIOR_FLIGHT_INSTRUCTOR,
    fi: process.env.ROLE_FLIGHT_INSTRUCTOR,
    se: process.env.ROLE_SINGLE_ENGINE,
    me: process.env.ROLE_MULTI_ENGINE,
    tr: process.env.ROLE_TYPE_RATING,
  };
}

const ROLE_LABELS = {
  exec: 'Executive Staff',
  academy: 'Academy Management',
  sfi: 'Senior Flight Instructor',
  fi: 'Flight Instructor',
  se: 'Single Engine Rating',
  me: 'Multi Engine Rating',
  tr: 'Type Rating',
};

const isDemo = () => String(process.env.DEMO_MODE).toLowerCase() === 'true';

function discordRolesToApp(discordRoleIds) {
  const map = roleMap();
  return Object.entries(map).filter(([, rid]) => rid && discordRoleIds.includes(rid)).map(([k]) => k);
}

async function botFetch(pathname, opts = {}) {
  const { botToken } = cfg();
  const res = await fetch(API + pathname, {
    ...opts,
    headers: {
      Authorization: `Bot ${botToken}`,
      'Content-Type': 'application/json',
      ...(opts.reason ? { 'X-Audit-Log-Reason': encodeURIComponent(opts.reason) } : {}),
      ...(opts.headers || {}),
    },
  });
  if (res.status === 429) {
    const body = await res.json().catch(() => ({}));
    const wait = Math.ceil((body.retry_after || 1) * 1000);
    await new Promise(r => setTimeout(r, wait));
    return botFetch(pathname, opts);
  }
  return res;
}

function avatarUrl(user) {
  if (!user) return null;
  if (user.avatar) return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=128`;
  const idx = Number((BigInt(user.id) >> 22n) % 6n);
  return `https://cdn.discordapp.com/embed/avatars/${idx}.png`;
}

function memberToProfile(member) {
  const u = member.user;
  return {
    id: u.id,
    username: u.username,
    displayName: member.nick || u.global_name || u.username,
    avatar: avatarUrl(u),
    roles: discordRolesToApp(member.roles || []),
  };
}

// ---------- OAuth2 ----------
function authorizeUrl(state) {
  const { clientId, redirectUri } = cfg();
  const p = new URLSearchParams({ client_id: clientId, redirect_uri: redirectUri, response_type: 'code', scope: 'identify', state });
  return `https://discord.com/oauth2/authorize?${p}`;
}

async function exchangeCode(code) {
  const { clientId, clientSecret, redirectUri } = cfg();
  const res = await fetch(API + '/oauth2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: clientId, client_secret: clientSecret, grant_type: 'authorization_code', code, redirect_uri: redirectUri }),
  });
  if (!res.ok) throw new Error('Discord token exchange failed (' + res.status + ')');
  const tok = await res.json();
  const me = await fetch(API + '/users/@me', { headers: { Authorization: `Bearer ${tok.access_token}` } });
  if (!me.ok) throw new Error('Could not read the Discord user');
  return me.json();
}

// ---------- Bot: members and roles ----------
async function getMember(userId) {
  if (isDemo()) {
    const m = store.db.demoMembers[userId];
    return m ? { ...m, roles: [...m.roles] } : null;
  }
  const { guildId } = cfg();
  const res = await botFetch(`/guilds/${guildId}/members/${userId}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('Discord member lookup failed (' + res.status + ')');
  return memberToProfile(await res.json());
}

async function searchMembers(query) {
  if (isDemo()) {
    const q = query.toLowerCase();
    return Object.values(store.db.demoMembers).filter(m => m.username.toLowerCase().includes(q) || m.displayName.toLowerCase().includes(q) || m.id === query).slice(0, 15);
  }
  const { guildId } = cfg();
  if (/^\d{15,22}$/.test(query)) {
    const m = await getMember(query);
    return m ? [m] : [];
  }
  const res = await botFetch(`/guilds/${guildId}/members/search?query=${encodeURIComponent(query)}&limit=15`);
  if (!res.ok) throw new Error('Discord member search failed (' + res.status + ')');
  return (await res.json()).map(memberToProfile);
}

async function setRole(userId, appRole, add, reason) {
  const rid = roleMap()[appRole];
  if (isDemo()) {
    const m = store.db.demoMembers[userId];
    if (!m) throw new Error('Member not found');
    m.roles = m.roles.filter(r => r !== appRole);
    if (add) m.roles.push(appRole);
    store.save();
    return;
  }
  if (!rid) throw new Error(`No Discord role id configured for ${appRole}`);
  const { guildId } = cfg();
  const res = await botFetch(`/guilds/${guildId}/members/${userId}/roles/${rid}`, { method: add ? 'PUT' : 'DELETE', reason });
  if (res.status !== 204 && !res.ok) {
    const body = await res.text();
    if (res.status === 403) throw new Error('The bot is not allowed to change this role. Give the bot "Manage Roles" and drag its role above Flight Instructor, Senior Flight Instructor and the rating roles in Discord (but below Academy Management).');
    throw new Error('Discord role change failed (' + res.status + ') ' + body.slice(0, 200));
  }
}

// Everyone in the server with one of the given app roles (for the team board). Cached for 10 minutes.
let rosterCache = { ts: 0, data: null };
async function membersWithRoles(appRoles) {
  if (isDemo()) return Object.values(store.db.demoMembers).filter(m => m.roles.some(r => appRoles.includes(r)));
  if (rosterCache.data && Date.now() - rosterCache.ts < 10 * 60e3) return rosterCache.data.filter(m => m.roles.some(r => appRoles.includes(r)));
  const { guildId } = cfg();
  if (!guildId || !cfg().botToken) return [];
  const all = [];
  let after = '0';
  for (let page = 0; page < 10; page++) { // up to 10,000 members
    const res = await botFetch(`/guilds/${guildId}/members?limit=1000&after=${after}`);
    if (!res.ok) throw new Error('Discord member list failed (' + res.status + ') - is the Server Members Intent on?');
    const batch = await res.json();
    for (const m of batch) { const p = memberToProfile(m); if (p.roles.length) all.push(p); }
    if (batch.length < 1000) break;
    after = batch[batch.length - 1].user.id;
  }
  rosterCache = { ts: Date.now(), data: all };
  return all.filter(m => m.roles.some(r => appRoles.includes(r)));
}
function clearRosterCache() { rosterCache = { ts: 0, data: null }; }

// Health check for the admin page
async function status(opts = {}) {
  const out = { demo: isDemo(), checks: [] };
  const c = cfg();
  const add = (name, ok, info) => out.checks.push({ name, ok, info });
  if (isDemo()) {
    add('Demo mode', true, 'DEMO_MODE=true: Discord is simulated. Set DEMO_MODE=false for production.');
    return out;
  }
  add('DISCORD_CLIENT_ID', !!c.clientId, c.clientId ? 'set' : 'missing');
  add('DISCORD_CLIENT_SECRET', !!c.clientSecret, c.clientSecret ? 'set' : 'missing');
  add('DISCORD_REDIRECT_URI', !!c.redirectUri, c.redirectUri || 'missing');
  add('DISCORD_BOT_TOKEN', !!c.botToken, c.botToken ? 'set' : 'missing');
  add('DISCORD_GUILD_ID', !!c.guildId, c.guildId || 'missing');
  if (!c.botToken || !c.guildId) return out;
  try {
    const g = await botFetch(`/guilds/${c.guildId}`);
    add('Bot can see the server', g.ok, g.ok ? (await g.json()).name : `HTTP ${g.status} - is the bot invited to the server?`);
    const r = await botFetch(`/guilds/${c.guildId}/roles`);
    if (r.ok) {
      const roles = await r.json();
      const me = await botFetch(`/users/@me`);
      const bot = me.ok ? await me.json() : null;
      let botTop = 0;
      if (bot) {
        const bm = await botFetch(`/guilds/${c.guildId}/members/${bot.id}`);
        if (bm.ok) {
          const mem = await bm.json();
          botTop = Math.max(0, ...roles.filter(x => mem.roles.includes(x.id)).map(x => x.position));
        }
      }
      for (const [k, rid] of Object.entries(roleMap())) {
        const role = roles.find(x => x.id === rid);
        // The bot hands out the student ratings and (for Academy Management) the instructor roles
        const manageable = ['se', 'me', 'tr', 'fi', 'sfi'].includes(k) || (k === 'academy' && opts.allowBotStaffRoles);
        if (!role) { add(`Role ${ROLE_LABELS[k]}`, false, rid ? `id ${rid} not found in the server` : 'not configured'); continue; }
        if (manageable) {
          const ok = role.position < botTop;
          add(`Role ${ROLE_LABELS[k]}`, ok, `"${role.name}"` + (ok ? ' - bot can assign it' : ' - drag the bot role ABOVE this role'));
        } else {
          // Safer: the bot sits BELOW the staff roles, so a leaked bot token cannot hand out staff rights
          const ok = role.position > botTop;
          add(`Role ${ROLE_LABELS[k]}`, ok, `"${role.name}"` + (ok ? ' - bot is below this role (safe)' : ' - the bot role is ABOVE this staff role: drag the bot role below it'));
        }
      }
    }
  } catch (e) {
    add('Discord API', false, e.message);
  }
  return out;
}

module.exports = { authorizeUrl, exchangeCode, getMember, searchMembers, setRole, status, isDemo, ROLE_LABELS, avatarUrl, roleMap, membersWithRoles, clearRosterCache };
