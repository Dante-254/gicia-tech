export const API_BASE = import.meta.env.VITE_API_BASE || "";

export function apiUrl(path: string): string {
  return API_BASE ? `${API_BASE}${path}` : path;
}

export function resolveImage(image?: string | null): string {
  if (!image) return "";
  if (/^(https?:|data:|blob:)/i.test(image)) return image;
  const encoded = encodeURI(image);
  return API_BASE ? `${API_BASE}${encoded}` : encoded;
}
