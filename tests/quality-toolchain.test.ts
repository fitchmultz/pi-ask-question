import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { join, resolve } from "node:path";
import { test as nodeTest } from "node:test";

nodeTest("the repository lint configuration requires a type-aware backend", () => {
  const cwd = resolve(import.meta.dirname, "..");
  const bin = join(cwd, "node_modules", ".bin");
  const lint = spawnSync(join(bin, "oxlint"), ["--deny-warnings", "extensions/lib/validate.ts"], {
    cwd,
    // tsrs-lint is an executable, so it cannot contain the requested child path.
    env: { ...process.env, OXLINT_TSGOLINT_PATH: join(bin, "tsrs-lint", "missing") },
    encoding: "utf8",
  });

  assert.ifError(lint.error);
  assert.equal(lint.status, 1);
  assert.match(`${lint.stdout}${lint.stderr}`, /Failed to find type-aware linter executable/);
});
