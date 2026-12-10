export const code = "M121018373";

// A missing title is the title-required rule's business (recorded decision), so a
// non-string title passes here.
export function check(note) {
  const title = note?.title;
  if (typeof title !== "string") return null;
  const hit = title.split(/\s+/).some((word) => word.toLowerCase() === "m121018373");
  return hit ? "title contains m121018373" : null;
}
