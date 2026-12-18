export const NO_STORE_HEADERS = {
  "cache-control": "no-store",
  "cdn-cache-control": "no-store",
  "vercel-cdn-cache-control": "no-store",
} as const;

/** Keep hashed scripts, styles and images cacheable, but never serve an old HTML shell. */
export function preventCachedPage(response: Response): Response {
  if (!response.headers.get("content-type")?.includes("text/html")) return response;
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(NO_STORE_HEADERS)) headers.set(key, value);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
