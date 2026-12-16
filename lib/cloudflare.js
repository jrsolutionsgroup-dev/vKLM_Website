// Starts the academy inside the Cloudflare Durable Object (called from worker.js).
let port = 8080;

function boot(sql, env) {
  globalThis.__VKLM_WORKER__ = true;
  globalThis.__VKLM_ENV__ = env;
  const store = require('./store');
  store.useBackend(require('./store-sql')(sql));
  const { app } = require('../server');
  // http.createServer on Workers does not open a real port; the number only links the server to its handler
  return { app, port: port++, flush: () => store.flush() };
}

module.exports = { boot };
