import { describe, expect, it } from "vitest";
import { NO_STORE_HEADERS, preventCachedPage } from "./fresh-content";

describe("fresh deployed content", () => {
  it("does not store HTML in the browser or Vercel cache", async () => {
    const original = new Response("<h1>Versi terbaru</h1>", {
      headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=0, must-revalidate" },
    });
    const response = preventCachedPage(original);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(response.headers.get("cdn-cache-control")).toBe("no-store");
    expect(response.headers.get("vercel-cdn-cache-control")).toBe("no-store");
    expect(await response.text()).toBe("<h1>Versi terbaru</h1>");
  });


  it("does not disable caching for scripts, styles, images or other assets", () => {
    const original = new Response("body", {
      headers: { "content-type": "text/css", "cache-control": "public, max-age=31536000, immutable" },
    });
    const response = preventCachedPage(original);
    expect(response).toBe(original);
    expect(response.headers.get("cache-control")).toBe("public, max-age=31536000, immutable");
  });
});
