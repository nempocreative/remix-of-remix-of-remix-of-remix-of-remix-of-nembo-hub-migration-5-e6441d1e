import { describe, expect, it } from "vitest";
import { PUBLIC_NEWS_COLUMNS, SECURITY_HEADERS, withSecurityHeaders } from "./security-policy";

describe("security policy", () => {
  it("excludes both private submitter fields from public article reads", () => {
    const fields = PUBLIC_NEWS_COLUMNS.split(",");
    expect(fields).not.toContain("submitter_email");
    expect(fields).not.toContain("submitter_name");
    expect(fields).toContain("content");
  });
  it("restricts framing, plugins and content-type sniffing", () => {
    expect(SECURITY_HEADERS["X-Content-Type-Options"]).toBe("nosniff");
    expect(SECURITY_HEADERS["Content-Security-Policy"]).toContain("object-src 'none'");
    expect(SECURITY_HEADERS["Content-Security-Policy"]).not.toContain("frame-ancestors *");
  });
  it("adds the security headers to every response and keeps a route's own value", async () => {
    const page = withSecurityHeaders(new Response("ok", { status: 201, headers: { "content-type": "text/html" } }));
    expect(page.status).toBe(201);
    expect(await page.text()).toBe("ok");
    expect(page.headers.get("X-Content-Type-Options")).toBe("nosniff");
    expect(page.headers.get("Strict-Transport-Security")).toContain("max-age=31536000");
    expect(page.headers.get("Content-Security-Policy")).toContain("frame-ancestors 'self'");
    const own = withSecurityHeaders(new Response("x", { headers: { "Referrer-Policy": "no-referrer" } }));
    expect(own.headers.get("Referrer-Policy")).toBe("no-referrer");
  });
});
