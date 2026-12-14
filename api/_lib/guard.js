// Shared request guard for the API routes. Files under api/_lib are not exposed as routes.
//
// Blocks browsers on other sites from using these endpoints. A script outside a browser can still
// forge the Origin header, so this stops casual cross-site use of your key, not a determined caller;
// the per-task limits in claude.js are what cap the cost of any single request.
export function originAllowed(req) {
  const origin = req.headers.origin;
  if (!origin) return true; // same-origin GETs and server-to-server calls send no Origin
  let host;
  try { host = new URL(origin).host; } catch { return false; }
  if (host === req.headers.host) return true;
  const extra = (process.env.ALLOWED_ORIGINS || '')
    .split(',').map(s => s.trim()).filter(Boolean);
  return extra.includes(origin);
}
