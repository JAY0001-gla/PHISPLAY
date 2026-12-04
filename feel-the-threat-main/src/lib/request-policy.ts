/** PhisPlay is a read-only educational application; it has no server mutations. */
export function rejectRequest(request: Request): 404 | 405 | null {
  let path = new URL(request.url).pathname;
  // Normalize encoded path segments before matching the reserved server-function namespace.
  try {
    for (let i = 0; i < 4; i++) {
      const next = decodeURIComponent(path);
      if (next === path) break;
      path = next;
    }
  } catch {
    return 404;
  }
  if (path.includes("%") || path.includes("\\") || /(?:^|\/)\.\.?($|\/)/.test(path)) return 404;
  if (/(?:^|\/)_serverfn(?:\/|$)/i.test(path) || request.headers.has("x-tsr-serverfn")) return 404;
  if (request.method !== "GET" && request.method !== "HEAD") return 405;
  return null;
}
