import Link from "next/link";

export default function ContactPage() {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
            <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#333] mb-4">Contact Us</h1>
            <p className="text-[#757575] max-w-md text-center mb-8">
                Get in touch with our team to start your project.
            </p>
            <Link href="/#contact" className="text-[#f55733] hover:underline text-sm font-medium">
                ← Back to Home
            </Link>
        </div>
    );
}
