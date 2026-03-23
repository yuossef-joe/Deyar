/**
 * Generates a URL-friendly slug from a string.
 * Example: "New Cairo Apartment" → "new-cairo-apartment"
 */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
