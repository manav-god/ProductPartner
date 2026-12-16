import { sql } from "@payloadcms/db-postgres/drizzle";
import { getCms } from "@/lib/cms";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
// Search engines, link previews and monitoring tools. They load pages but are not readers.
const botPattern =
  /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|quora|whatsapp|telegram|discord|lighthouse|headless|pingdom|uptime|monitor|curl|wget|python|axios|node-fetch|go-http/i;

type DrizzleLike = { execute: (query: unknown) => Promise<{ rows: Record<string, unknown>[] }> };

function readSlug(value: unknown) {
  const slug = typeof value === "string" ? value.trim() : "";
  return slug && slug.length <= 200 && slugPattern.test(slug) ? slug : "";
}

function database(payload: Awaited<ReturnType<typeof getCms>>) {
  return (payload.db as unknown as { drizzle: DrizzleLike }).drizzle;
}

/** The current count of a published post, without adding a view. The page shows it when today's view is already counted. */
export async function GET(request: Request) {
  const slug = readSlug(new URL(request.url).searchParams.get("slug"));
  if (!slug) return Response.json({ ok: false }, { status: 400 });
  try {
    const result = await database(await getCms()).execute(
      sql`select views from posts where slug = ${slug} and status = 'published' limit 1`,
    );
    const row = result.rows[0];
    if (!row) return Response.json({ ok: false }, { status: 404 });
    return Response.json(
      { ok: true, views: Number(row.views) || 0 },
      { headers: { "cache-control": "no-store" } },
    );
  } catch {
    return Response.json({ ok: false }, { status: 500 });
  }
}

/**
 * Adds one view to a published post and returns the new count. The browser calls it once per post per day.
 * The count is written straight to the column, so the post's "Last Updated" date does not change.
 */
export async function POST(request: Request) {
  // Only the site's own pages may count a view.
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return Response.json({ ok: false }, { status: 403 });

  if (botPattern.test(request.headers.get("user-agent") || "")) {
    return Response.json({ ok: false, reason: "bot" });
  }

  let slug = "";
  try {
    slug = readSlug(((await request.json()) as { slug?: unknown }).slug);
  } catch {
    slug = "";
  }
  if (!slug) return Response.json({ ok: false }, { status: 400 });

  try {
    const result = await database(await getCms()).execute(
      sql`update posts set views = coalesce(views, 0) + 1 where slug = ${slug} and status = 'published' returning views`,
    );
    const row = result.rows[0];
    if (!row) return Response.json({ ok: false }, { status: 404 });
    return Response.json({ ok: true, views: Number(row.views) || 0 }, { headers: { "cache-control": "no-store" } });
  } catch {
    return Response.json({ ok: false }, { status: 500 });
  }
}
