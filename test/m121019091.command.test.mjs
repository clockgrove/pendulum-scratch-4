import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../src/commands/m121019091.mjs";

// No database: each case throws before any query, so the client is null.
for (const args of [
  ["--limit", "0"],
  ["--limit", "1e1"],
  ["--limit", "+5"],
  ["--limit", "5.0"],
  ["--limit", " 5"],
  ["--limit", "2147483648"],
  ["--limit"],
  ["--newest"],
  ["5"],
]) {
  test(`notes m121019091: BAD_ARGS for ${JSON.stringify(args)}`, async () => {
    await assert.rejects(run(null, args), { code: "BAD_ARGS" });
  });
}
