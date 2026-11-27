/**
 * Prefix a public/ asset path with the site base so links work both locally
 * ("/") and on a GitHub Pages project URL ("/<repo>/").
 *
 *   withBase("images/team/jane.jpg") -> "/jmu-hydropower-site/images/team/jane.jpg"
 */
export function withBase(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith("#") || path.startsWith("mailto:")) {
    return path;
  }
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}

/** "Jane Q. Doe" -> "JD" for photo placeholders. */
export function initials(name: string): string {
  const parts = name.split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}
