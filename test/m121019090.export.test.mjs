import assert from "node:assert/strict";
import { test } from "node:test";
import { load } from "../src/discover.mjs";
import { format } from "../src/export/m121019090.mjs";

test("m121019090: id, title and ;-joined tags split by tabs, one line per row, no trailing newline", () => {
  const rows = [
    { id: 2, title: "second", tags: [] },
    { id: 1, title: "first", tags: ["x", "y"] },
  ];
  assert.equal(format(rows), "2\tsecond\t\n1\tfirst\tx;y");
});

test("m121019090: an empty list gives an empty string", () => {
  assert.equal(format([]), "");
});

test("m121019090: discovery finds the format by name", async () => {
  assert.equal((await load("export", "m121019090")).format, format);
});
