// `notes m121019091 [--limit N]`: the N newest note titles (default 5) on one line, newest first, joined by " | ".
import { parseArgs } from "node:util";
import { list } from "../notes.mjs";

const badArgs = (message) => Object.assign(new Error(message), { code: "BAD_ARGS" });
const MAX_LIMIT = 2147483647;

/** The newest titles joined by " | ", "" for an empty store; BAD_ARGS for a bad option or limit, before any query. */
export async function run(client, args) {
  let values;
  try {
    ({ values } = parseArgs({ args, options: { limit: { type: "string", default: "5" } } }));
  } catch (e) {
    throw badArgs(e.message);
  }
  const limit = Number(values.limit);
  if (!/^\d+$/.test(values.limit) || limit < 1 || limit > MAX_LIMIT) throw badArgs(`not a limit: ${values.limit}`);
  return (await list(client)).slice(0, limit).map((note) => note.title).join(" | ");
}
