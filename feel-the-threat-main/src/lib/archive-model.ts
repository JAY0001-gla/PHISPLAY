/** Pure archive filtering, shared by homepage and wing pages. */
export type ArchiveEntry = {
  slug: string;
  name: string;
  hook: string;
  category: string;
  level: string;
};
export type ArchiveFilters = { query: string; wing: string; level: string; status: string };
export const initialArchiveFilters: ArchiveFilters = {
  query: "",
  wing: "all",
  level: "all",
  status: "all",
};
export function filterArchive<T extends ArchiveEntry>(
  entries: readonly T[],
  filters: ArchiveFilters,
  completed: ReadonlySet<string>,
): T[] {
  const words = filters.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return entries.filter((entry) => {
    const text =
      `${entry.name} ${entry.slug} ${entry.hook} ${entry.category} ${entry.level}`.toLowerCase();
    return (
      words.every((word) => text.includes(word)) &&
      (filters.wing === "all" || entry.category === filters.wing) &&
      (filters.level === "all" || entry.level === filters.level) &&
      (filters.status === "all" ||
        (filters.status === "completed" ? completed.has(entry.slug) : !completed.has(entry.slug)))
    );
  });
}
