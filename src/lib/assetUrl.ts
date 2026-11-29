/**
 * public/ asset paths contain spaces and non-ASCII directory names.
 * Encode each segment so the same path works in <img>, next/image and links.
 */
export function assetUrl(src: string): string {
  return src
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
}
