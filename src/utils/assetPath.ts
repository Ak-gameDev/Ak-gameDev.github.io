export function assetPath(path: string): string {
  if (!path) {
    return "";
  }

  if (/^(https?:\/\/|data:|blob:|\/\/)/i.test(path)) {
    return path;
  }

  const base = import.meta.env.BASE_URL;
  const normalizedPath = path.replace(/^\/+/, "");

  return `${base}${normalizedPath}`;
}
