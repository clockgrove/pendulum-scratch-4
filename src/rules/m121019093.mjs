// A note's title may not contain the word m121019093.
export const code = "M121019093";

/** "title contains m121019093" when a whitespace-separated word of the title equals m121019093 ignoring case; else null. */
export function check(note) {
  if (typeof note?.title !== "string") return null; // a missing title is title-required's business
  return note.title.split(/\s+/).some((word) => word.toLowerCase() === "m121019093") ? "title contains m121019093" : null;
}
