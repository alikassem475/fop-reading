// Prefix for files in /public when the site is hosted under a sub-path (e.g. GitHub Pages).
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${basePath}${path}`;
}
