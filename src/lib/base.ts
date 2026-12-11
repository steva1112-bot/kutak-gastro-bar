/**
 * Prefiks putanje kada se sajt objavljuje u podfolderu
 * (npr. GitHub Pages: https://korisnik.github.io/kutak-gastro-bar/).
 * Na običnom hostingu je prazan.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBase(path: string) {
  return path.startsWith("/") && !path.startsWith("//") ? `${BASE_PATH}${path}` : path;
}
