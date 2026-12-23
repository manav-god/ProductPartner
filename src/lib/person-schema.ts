type JsonObject = Record<string, unknown>;

export type PersonNode = JsonObject & { "@type": unknown; name: string };

type Result = { person: PersonNode; error?: undefined } | { person?: undefined; error: string };

const isObject = (value: unknown): value is JsonObject =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isPerson = (node: JsonObject) =>
  [node["@type"]].flat().some((type) => type === "Person");

/** Reads a Person schema pasted in the admin, with or without its <script> tag. */
export function parsePersonSchema(value: string): Result {
  const json = value
    .trim()
    .replace(/^<script\b[^>]*>/i, "")
    .replace(/<\/script>$/i, "")
    .trim();

  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    return {
      error:
        "This is not valid JSON. Check for a missing comma, bracket or straight quote (\"), then save again.",
    };
  }

  const list = isObject(data) && Array.isArray(data["@graph"]) ? data["@graph"] : [data].flat();
  const people = list.filter(isObject).filter(isPerson);

  if (list.length !== 1 || people.length !== 1) {
    return { error: 'Add one schema only, with "@type": "Person".' };
  }

  const person: JsonObject = { ...people[0] };
  delete person["@context"];

  if (typeof person.name !== "string" || !person.name.trim()) {
    return { error: 'The Person schema needs a "name".' };
  }

  return { person: person as PersonNode };
}

/** The post's own Person schema, or null when the field is empty or can't be read. */
export function personSchemaOf(value: string | null | undefined): PersonNode | null {
  if (!value?.trim()) return null;
  return parsePersonSchema(value).person ?? null;
}
