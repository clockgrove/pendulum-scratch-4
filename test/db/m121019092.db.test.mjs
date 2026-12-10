import assert from "node:assert/strict";
import { test } from "node:test";
import { run as bump } from "../../src/commands/bump-m121019092.mjs";
import { add } from "../../src/notes.mjs";
import { freshSchema } from "./helpers.mjs";

const count = async (client, id) => (await client.query("SELECT m121019092_count FROM notes WHERE id = $1", [id])).rows[0].m121019092_count;

test("notes bump-m121019092: a new note starts at 0 and two bumps give 2", async (t) => {
  const client = await freshSchema(t);
  const a = await add(client, { title: "counted" });
  assert.equal(await count(client, a.id), 0);
  assert.equal(await bump(client, [String(a.id)]), `#${a.id} m121019092_count=1`);
  assert.equal(await bump(client, [String(a.id)]), `#${a.id} m121019092_count=2`);
  assert.equal(await count(client, a.id), 2);
});

test("notes bump-m121019092: an unknown id and an id outside int4 give the no-note line", async (t) => {
  const client = await freshSchema(t);
  const a = await add(client, { title: "only" });
  const unknown = String(a.id + 1);
  assert.equal(await bump(client, [unknown]), `no note #${unknown}`);
  assert.equal(await bump(client, ["2147483648"]), "no note #2147483648");
  assert.equal(await count(client, a.id), 0);
});

test("notes bump-m121019092: BAD_ID for a missing id and for 1e2", async (t) => {
  const client = await freshSchema(t);
  await assert.rejects(bump(client, []), { code: "BAD_ID" });
  await assert.rejects(bump(client, ["1e2"]), { code: "BAD_ID" });
});
