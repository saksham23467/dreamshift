import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import { showArchiveFoot } from "./pwvault.ts";

test("showArchiveFoot keeps the Back to the items toggle visible when the archive becomes empty", () => {
  assert.equal(showArchiveFoot(false, 0), false);
  assert.equal(showArchiveFoot(false, 1), true);
  assert.equal(showArchiveFoot(true, 1), true);
  assert.equal(showArchiveFoot(true, 0), true);
});

test("VaultPage gates the archive footer toggle with showArchiveFoot instead of archived > 0", () => {
  const src = fs.readFileSync(new URL("./PasswordVaults.tsx", import.meta.url), "utf8");
  assert.ok(src.includes("showArchiveFoot(archive, archived)"), "VaultPage should use showArchiveFoot(archive, archived)");
  assert.ok(!/\{archived > 0 && \(\s*<Button[^>]*pw-list-foot/.test(src), "VaultPage must not hide pw-list-foot when archived drops to 0 while viewing archive");
});
