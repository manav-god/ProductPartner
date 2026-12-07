const MAX_KEYWORDS = 5;
const MAX_LENGTH = 80;

export function focusKeywords(
  values: Array<string | null | undefined> | null | undefined,
) {
  const seen = new Set<string>();
  const phrases: string[] = [];

  for (const value of values ?? []) {
    const phrase = (value ?? "")
      .replace(/[\u0000-\u001F\u007F]/g, " ")
      .replace(/<[^>]*>/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, MAX_LENGTH);

    if (!phrase) continue;

    const key = phrase.toLocaleLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    phrases.push(phrase);
    if (phrases.length === MAX_KEYWORDS) break;
  }

  return phrases;
}
