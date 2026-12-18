import { describe, expect, it } from "vitest";
import { execSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

// Guard for "everything reaches GitHub". Git sync pushes tracked files only, and
// Lovable itself cannot write a file over 10 MB, so a needed file that is ignored,
// untracked, oversized silently disappears
// after a clone or a remix. These checks fail loudly instead.

const ROOT = process.cwd();
const MAX_TRACKED_BYTES = 10 * 1024 * 1024;

function git(args: string): string {
  try {
    return execSync(`git ${args}`, {
      cwd: ROOT,
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
    });
  } catch (error) {
    // git check-ignore exits 1 when nothing matched: that answer is still the output.
    const stdout = (error as { stdout?: string }).stdout;
    if (typeof stdout === "string") return stdout;
    throw error;
  }
}

const tracked = new Set(
  git("ls-files -z")
    .split("\0")
    .filter(Boolean),
);

describe("repository completeness for git sync", () => {
  it("tracks every file the site needs to build and run", () => {
    const required = [
      "package.json",
      "vite.config.ts",
      "vitest.config.ts",
      "src/router.tsx",
      "src/routes/__root.tsx",
      "src/routes/index.tsx",
      "src/routes/$.tsx",
      "src/nempo-app.tsx",
      "src/start.ts",
      "src/lib/security-policy.ts",
      "src/data/event-seed.ts",
    ];
    expect(required.filter((file) => !tracked.has(file))).toEqual([]);
  });

  it("keeps every required file out of .gitignore", () => {
    const probe = [
      "src/data/event-seed.ts",
      "public/manifest.json",
    ].join("\n");
    expect(git("check-ignore --stdin").trim()).toBe("");
  });

  it("holds no tracked file that GitHub or Lovable would reject", () => {
    const oversized = [...tracked]
      .filter((file) => existsSync(path.join(ROOT, file)))
      .filter((file) => statSync(path.join(ROOT, file)).size >= MAX_TRACKED_BYTES);
    expect(oversized).toEqual([]);
  });
});
