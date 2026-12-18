/** Public article fields: submission contact details are deliberately excluded. */
export const PUBLIC_NEWS_COLUMNS = "id,title,slug,summary,content,image,category,author,source_name,source_url,photo_source,location,event_date,published_at,featured,active,status,created_at,updated_at";

export const SECURITY_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(self), microphone=(self), geolocation=(self), payment=()",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
  // Allow Lovable's embedded preview; disallow embedding by unrelated origins.
  "Content-Security-Policy": "frame-ancestors 'self' https://lovable.dev https://*.lovable.dev https://lovable.app https://*.lovable.app; object-src 'none'; base-uri 'self'; form-action 'self'",
};

/** Adds the site-wide security headers to a response without replacing headers a route already set. */
export function withSecurityHeaders(response: Response): Response {
  // Redirect and upgrade responses can carry immutable headers; copy instead of mutating.
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    if (!headers.has(key)) headers.set(key, value);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
