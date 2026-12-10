import assert from "node:assert/strict";
import { test } from "node:test";
import { add, list } from "../../src/notes.mjs";
import { freshSchema } from "./helpers.mjs";

test("add() refuses a title with the word m121019093 with M121019093 and accepts one without it", async (t) => {
  const client = await freshSchema(t);
  await assert.rejects(add(client, { title: "see m121019093 here" }), { code: "M121019093", message: "title contains m121019093" });
  assert.deepEqual(await list(client), []);
  const a = await add(client, { title: "see m121019093x here" });
  assert.deepEqual(await list(client), [{ id: a.id, title: "see m121019093x here", tags: [] }]);
});
