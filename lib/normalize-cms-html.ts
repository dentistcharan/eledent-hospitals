const INTERNAL_ORIGIN_PATTERN =
  /https?:\/\/(?:www\.)?eledenthospitals\.com(?=\/|["'#?\s]|$)/gi;

const REDIRECTING_INTERNAL_PATHS: Record<string, string> = {
  "/services/dental-veneers-in-hyderabad": "/services/dental-veneers",
  "/services/invisalign-treatment-hyderabad": "/services/invisalign-treatment",
  "/what-is-smile-design-types-treatment-its-cost":
    "/blogs/what-is-smile-design-types-treatment-its-cost",
  "/services/advanced-dental-implants":
    "/services/advanced-and-painless-dental-implants",
  "/best-reasons-to-have-your-teeth-professionally-whitened":
    "/blogs/best-reasons-to-have-your-teeth-professionally-whitened",
};

export function normalizeCmsHtml(html: string): string {
  if (!html) return html;

  return html
    .replace(INTERNAL_ORIGIN_PATTERN, "")
    .replace(
      /(href=["'])(\/[^"'?#]*)(?=\?[^"']*|#[^"']*|["'])/gi,
      (_match, prefix: string, path: string) =>
        `${prefix}${REDIRECTING_INTERNAL_PATHS[path] ?? path}`
    )
    .replace(
      /(href=["'])(\/[^"'?#]*?)\/(\?[^"']*|#[^"']*)?(["'])/gi,
      (_match, prefix: string, path: string, suffix = "", quote: string) =>
        `${prefix}${path || "/"}${suffix}${quote}`
    );
}
