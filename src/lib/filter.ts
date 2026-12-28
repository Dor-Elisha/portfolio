export function filterByTag<T extends { tags: string[] }>(
  items: T[],
  tag: string | null,
): T[] {
  return tag === null ? items : items.filter((item) => item.tags.includes(tag));
}
