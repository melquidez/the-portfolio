import Link from "next/link";

export default function ServicesPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#333] mb-4">Our Services</h1>
      <p className="text-[#757575] max-w-md text-center mb-8">
        Explore our range of branding, web design, development, and marketing services.
      </p>
      <Link href="/" className="text-[#f55733] hover:underline text-sm font-medium">
        ← Back to Home
      </Link>
    </div>
  );
}
