// Adds the GitHub Pages base path to files in /public (e.g. "/images/hero.jpg"),
// so photos still load when the site lives at org-name.github.io/repo-name.
export function asset(src: string) {
  if (!src || /^https?:\/\//.test(src)) return src;
  return `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${src}`;
}
