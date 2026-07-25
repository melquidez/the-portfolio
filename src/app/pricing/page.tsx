import Link from "next/link";

export default function PricingPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#333] mb-4">Pricing</h1>
      <p className="text-[#757575] max-w-md text-center mb-8">
        View our pricing plans and choose what works for you.
      </p>
      <Link href="/#pricing" className="text-[#f55733] hover:underline text-sm font-medium">
        ← View Plans
      </Link>
    </div>
  );
}
