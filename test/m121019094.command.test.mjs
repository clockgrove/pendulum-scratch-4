import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../src/commands/m121019094.mjs";

const ok = ["--tag", "t", "--embedding", "1,2,3"];

// No database: each case throws before any query, so the client is null.
for (const args of [
  ["--embedding", "1,2,3"],
  ["--tag", "", "--embedding", "1,2,3"],
  ["--tag", "t"],
  ["--tag", "t", "--embedding", ""],
  ["--tag", "t", "--embedding", "1,2"],
  ["--tag", "t", "--embedding", "1,2,3,4"],
  ["--tag", "t", "--embedding", "-1,2,3"],
  ["--tag", "t", "--embedding", "1,2,4e38"],
  ["--tag", "t", "--embedding", "1,2,341000000000000000000000000000000000000"],
  ["--tag", "t", "--embedding=-1,2,-341000000000000000000000000000000000000"],
  ["--tag", "t", "--embedding", "1,2,x"],
  ["--tag", "t", "--embedding", "1,2,1."],
  ["--tag", "t", "--embedding", "1, 2,3"],
  [...ok, "--k", "0"],
  [...ok, "--k", "2147483648"],
  [...ok, "--k", "1e1"],
  [...ok, "--k", "+2"],
  [...ok, "--k"],
  ["--tag"],
  [...ok, "--near"],
  [...ok, "extra"],
]) {
  test(`notes m121019094: BAD_ARGS for ${JSON.stringify(args)}`, async () => {
    await assert.rejects(run(null, args), { code: "BAD_ARGS" });
  });
}

// A stub client, only to show the parsed arguments reach the query; the database test proves the query itself.
test("notes m121019094: a valid line reaches the query, with --embedding=-1,2,3 and k as a number", async () => {
  const calls = [];
  const client = { query: async (sql, params) => (calls.push(params), { rows: [{ id: 2, title: "b", distance: 1.23456 }] }) };
  assert.equal(await run(client, ["--tag", "t", "--embedding=-1,2.5,0", "--k", "2147483647"]), "#2 b (1.235)");
  assert.deepEqual(calls, [["[-1,2.5,0]", "t", 2147483647]]);
});
