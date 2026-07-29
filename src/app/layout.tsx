import type { Metadata } from "next";
import "./globals.css";
import RootClient from "./RootClient";

export const metadata: Metadata = {
    title: "MELQUIDEZ — Creative Digital Studio",
    description:
        "Creative studio crafting impactful brands and websites with strategy, design, code, and marketing — built for modern businesses.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="h-full antialiased">
            <body className="min-h-full flex flex-col">
                <RootClient>{children}</RootClient>
            </body>
        </html>
    );
}
