// All bundled assets live in public/assets. Using a relative base keeps the
// built site working from a subdirectory (GitHub Pages) and from file://.
export function assetUrl(path) {
  if (!path) return path;
  if (/^(?:[a-z]+:|data:|#|\/\/)/i.test(path)) return path;
  const base = import.meta.env.BASE_URL || './';
  return `${base}${String(path).replace(/^\/+/, '')}`;
}
