export function tampilkanRusa(path: string): boolean {
  const pathname = (path.split(/[?#]/)[0] ?? "/").replace(/\/+$/, "") || "/";
  if (pathname.startsWith("/program/")) return false;
  if (pathname === "/preview" || pathname.startsWith("/preview/")) return false;
  return !["/raksa-bumi", "/pasar-seni-garut-2026", "/garut-beans"].some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}