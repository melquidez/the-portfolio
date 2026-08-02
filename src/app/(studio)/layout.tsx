/**
 * (studio) route group layout.
 *
 * This intentionally renders NO site chrome (Navbar/Footer/loading screen).
 * The Sanity editor needs a clean, isolated surface, so this layout just
 * passes the Studio page through. The page handles <NextStudio> on its own.
 */
export { metadata, viewport } from "next-sanity/studio";

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
