import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

/**
 * Sanity webhook receiver.
 *
 * When you publish/unpublish a document in the Sanity Studio, Sanity POSTs
 * here (if configured). We revalidate the routes that serve that content so
 * the live site updates within seconds — no rebuild, no redeploy.
 *
 * Protected by a shared secret set via SANITY_WEBHOOK_SECRET.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json(
      { message: "SANITY_WEBHOOK_SECRET not set" },
      { status: 500 },
    );
  }

  // Validate the shared secret (passed via the request body or header).
  const body = await req.json().catch(() => ({}));
  const authHeader = req.headers.get("authorization") ?? "";
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7)
    : body.secret ?? "";

  if (token !== secret) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  const docType = body._type ?? body.sanity?.documentType;

  try {
    // Revalidate the paths that serve Sanity content. Invalidate the
    // shared tag too so any query tagged the same way refreshes.
    // (Next 16 requires a cache-life profile as the 2nd arg.)
    revalidateTag("sanity", "seconds");
    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath("/blogs");
    revalidatePath("/services");

    // For individual docs, revalidate their detail route.
    if (docType === "project") {
      const slug = body.slug?.current ?? body.title;
      if (slug) revalidatePath(`/projects/${slug}`);
      revalidatePath("/projects");
    } else if (docType === "post") {
      const slug = body.slug?.current ?? body.title;
      if (slug) revalidatePath(`/blogs/${slug}`);
      revalidatePath("/blogs");
    }

    return NextResponse.json({ revalidated: true, now: Date.now() });
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown error";
    return NextResponse.json(
      { revalidated: false, message },
      { status: 500 },
    );
  }
}
