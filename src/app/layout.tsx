import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/standard.css";
import "@fontsource-variable/manrope";
import "lenis/dist/lenis.css";
import "./globals.scss";

const title = "FORMSTATE — Performance Club | Built Through Discipline";
const description = "A premium athletic performance club for strength, conditioning and coached training. Programs, timetable and membership from ₹2,499 a month. Concept project.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "FORMSTATE", locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#111313" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
