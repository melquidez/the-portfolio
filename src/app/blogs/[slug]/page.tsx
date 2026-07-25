import Link from "next/link";

export default async function BlogPostPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const title = slug
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");

    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
            <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#333] mb-4">
                {title}
            </h1>
            <p className="text-[#757575] max-w-md text-center mb-4">
                Full article coming soon.
            </p>
            <p className="text-xs text-[#cfcfcf] mb-8">Published on May 5, 2025</p>
            <Link
                href="/#insights"
                className="text-[#f55733] hover:underline text-sm font-medium"
            >
                ← Back to Insights
            </Link>
        </div>
    );
}
