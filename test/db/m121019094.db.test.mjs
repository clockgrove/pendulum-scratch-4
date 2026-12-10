import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../../src/commands/m121019094.mjs";
import { add } from "../../src/notes.mjs";
import { freshSchema } from "./helpers.mjs";

test("notes m121019094: tagged notes nearest first, untagged excluded, capped by --k", async (t) => {
  const client = await freshSchema(t);
  const args = (...more) => ["--tag", "x", "--embedding", "0,0,0", ...more];
  assert.equal(await run(client, args()), "");
  const untagged = await add(client, { title: "untagged", tags: ["y"], embedding: [0, 0, 0] });
  const far = await add(client, { title: "far", tags: ["x"], embedding: [0, 0, 5] });
  const near = await add(client, { title: "near", tags: ["y", "x"], embedding: [0, 3, 4] });
  await add(client, { title: "no embedding", tags: ["x"] });
  const tie = await add(client, { title: "tie", tags: ["x"], embedding: [3, 0, 4] });
  const nearest = await add(client, { title: "nearest", tags: ["x"], embedding: [1, 0, 0] });
  assert.ok(untagged.id < nearest.id);
  assert.equal(await run(client, args("--k", "10")), [`#${nearest.id} nearest (1.000)`, `#${far.id} far (5.000)`, `#${near.id} near (5.000)`, `#${tie.id} tie (5.000)`].join("\n"));
  assert.equal(await run(client, args()), [`#${nearest.id} nearest (1.000)`, `#${far.id} far (5.000)`, `#${near.id} near (5.000)`].join("\n"));
  assert.equal(await run(client, args("--k", "1")), `#${nearest.id} nearest (1.000)`);
  assert.equal(await run(client, ["--tag", "x", "--embedding=-1,0,0.5"]).then((s) => s.split("\n")[0]), `#${nearest.id} nearest (2.062)`);
  assert.equal(await run(client, ["--tag", "z", "--embedding", "0,0,0"]), "");
});
