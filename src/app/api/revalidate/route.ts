import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

/**
 * Sanity webhook receiver — triggers ISR revalidation so published
 * content appears on the live site within seconds (no rebuild).
 *
 * Protected by a shared secret set via `SANITY_WEBHOOK_SECRET`.
 * The Sanity webhook sends it in the `Authorization: Bearer <secret>`
 * header (best practice). We also accept it as a `secret` field in the
 * body for convenience.
 */
export async function POST(req: NextRequest) {
  const expected = process.env.SANITY_WEBHOOK_SECRET;
  if (!expected) {
    return NextResponse.json(
      { ok: false, message: "SANITY_WEBHOOK_SECRET not set" },
      { status: 500 },
    );
  }

  const body = await req.json().catch(() => ({}));

  // Accept secret from Authorization: Bearer <secret> header or body.secret.
  const authHeader = req.headers.get("authorization") ?? "";
  const fromHeader = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : "";
  const fromBody = typeof body.secret === "string" ? body.secret : "";

  if (!fromHeader && !fromBody) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  if (fromHeader !== expected && fromBody !== expected) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const docType = body._type ?? body.sanity?.documentType;
  try {
    // Invalidate the tagged Sanity queries + the sections that serve them.
    revalidateTag("sanity", "seconds");
    revalidatePath("/", "page");
    revalidatePath("/projects", "page");
    revalidatePath("/blogs", "page");
    revalidatePath("/services", "page");

    // Revalidate the specific detail route for the changed document.
    if (docType === "project") {
      const slug = body.slug?.current ?? body.title;
      if (slug) revalidatePath(`/projects/${slug}`, "page");
    } else if (docType === "post") {
      const slug = body.slug?.current ?? body.title;
      if (slug) revalidatePath(`/blogs/${slug}`, "page");
    }

    return NextResponse.json({ revalidated: true, now: Date.now() });
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown error";
    return NextResponse.json({ revalidated: false, message }, { status: 500 });
  }
}
