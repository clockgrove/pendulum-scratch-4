// `notes m121019094 --tag T --embedding 1,2,3 [--k N]`: the k notes carrying tag T nearest the embedding (default 3).
import { parseArgs } from "node:util";
import { vectorText } from "../notes.mjs";

const badArgs = (message) => Object.assign(new Error(message), { code: "BAD_ARGS" });
const MAX_K = 2147483647;
// pgvector stores float4: a larger magnitude is a database error, so it is refused here first.
const MAX_ABS = 3.4e38;
const NUMBER = /^-?\d+(\.\d+)?$/;

/** The embedding's three numbers, or BAD_ARGS. */
function parseEmbedding(text) {
  const parts = text.split(",");
  if (parts.length !== 3 || !parts.every((p) => NUMBER.test(p) && Math.abs(Number(p)) <= MAX_ABS)) throw badArgs(`not an embedding: ${text}`);
  return parts.map(Number);
}

/** `#<id> <title> (<distance to 3 places>)` lines, nearest first then by id; "" for none; BAD_ARGS before any query. */
export async function run(client, args) {
  let values;
  try {
    ({ values } = parseArgs({ args, options: { tag: { type: "string" }, embedding: { type: "string" }, k: { type: "string", default: "3" } } }));
  } catch (e) {
    throw badArgs(e.message);
  }
  if (!values.tag) throw badArgs("--tag is required");
  if (!values.embedding) throw badArgs("--embedding is required");
  const embedding = parseEmbedding(values.embedding);
  const k = Number(values.k);
  if (!/^\d+$/.test(values.k) || k < 1 || k > MAX_K) throw badArgs(`not a k: ${values.k}`);
  const sql = "SELECT id, title, embedding <-> $1::vector AS distance FROM notes WHERE embedding IS NOT NULL AND $2 = ANY(tags) ORDER BY distance, id LIMIT $3";
  const { rows } = await client.query(sql, [vectorText(embedding), values.tag, k]);
  return rows.map((r) => `#${r.id} ${r.title} (${r.distance.toFixed(3)})`).join("\n");
}
