/**
 * Production-ready Search Helper Utilities
 * Multi-field, tokenized, case-insensitive, fuzzy-tolerant search
 */

export type SearchFieldExtractor<T> =
  | keyof T
  | ((item: T) => string | number | null | undefined);

/**
 * Normalizes text for comparison (lowercase, trimmed, collapsed whitespace)
 */
export function normalizeSearchText(text: string | number | null | undefined): string {
  if (text === null || text === undefined) return '';
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}

/**
 * Multi-field tokenized search function
 * Tokenizes the query (e.g. "rahul opd" -> ["rahul", "opd"])
 * and requires every token to appear in at least one of the item's searchable fields.
 */
export function filterByQuery<T>(
  items: T[],
  query: string,
  fields: SearchFieldExtractor<T>[],
): T[] {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return items;

  const tokens = normalizedQuery.split(' ').filter(Boolean);

  return items.filter((item) => {
    // Collect all field values into a single searchable string
    const searchableContent = fields
      .map((field) => {
        if (typeof field === 'function') {
          return normalizeSearchText(field(item));
        }
        return normalizeSearchText(item[field] as any);
      })
      .join(' ');

    // Every token in the search query must match somewhere in the item's content
    return tokens.every((token) => searchableContent.includes(token));
  });
}

/**
 * Debounce helper function
 */
export function debounce<F extends (...args: any[]) => any>(
  fn: F,
  delay: number = 300,
): (...args: Parameters<F>) => void {
  let timer: ReturnType<typeof setTimeout> | null = null;
  return (...args: Parameters<F>) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

export default {
  normalizeSearchText,
  filterByQuery,
  debounce,
};
