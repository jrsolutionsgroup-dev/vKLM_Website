// Cloudflare Workers entry point.
//
// How a request flows:
//  1. Pages and files (website, academy, staff, css, js) come straight from dist/ - see "assets" in wrangler.jsonc.
//  2. /api/* and /auth/* come here. They are passed to ONE Durable Object ("Academy"),
//     which runs the normal server.js and keeps all data in its own SQLite storage.
//     One object = every request sees the same data, nothing gets overwritten.
//  3. /docs-private/* (the handbooks) is blocked here; server.js hands them out after a role check.
import { DurableObject } from 'cloudflare:workers';
import { httpServerHandler } from 'cloudflare:node';
import cf from './lib/cloudflare.js';

export class Academy extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    try {
      this.academy = cf.boot(ctx.storage.sql, env);
      this.handler = httpServerHandler(this.academy.app.listen(this.academy.port));
    } catch (e) {
      console.error('[academy] start failed:', e);
      this.startError = e;
    }
  }

  async fetch(request) {
    if (this.startError) {
      return new Response('vKLM Academy could not start: ' + this.startError.message + '\nCheck the settings (Variables and Secrets) in the Cloudflare dashboard.', {
        status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' },
      });
    }
    const response = await this.handler.fetch(request, this.env, this.ctx);
    try { this.academy.flush(); } catch (e) { console.error('[store] save failed:', e); }
    return response;
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/docs-private/')) return new Response('Not found', { status: 404 });

    // Tell server.js who the visitor is. Cloudflare always sets cf-connecting-ip; anything the visitor sent is overwritten.
    const headers = new Headers(request.headers);
    const ip = request.headers.get('cf-connecting-ip') || (env.NODE_ENV === 'production' ? '0.0.0.0' : '127.0.0.1');
    headers.set('x-forwarded-for', ip);
    headers.set('x-forwarded-proto', url.protocol.replace(':', ''));
    return env.ACADEMY.getByName('main').fetch(new Request(request, { headers }));
  },
};
