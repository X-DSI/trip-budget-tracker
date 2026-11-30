/** Screen-reader text for a badged item: "Expenses, 3 new". */
export function badgeLabel(label: string, count: number): string {
  return count > 0 ? `${label}, ${count} new` : label;
}
