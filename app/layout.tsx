import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { intro, role, siteUrl } from "@/content/site";
import "./globals.css";

const body = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-vietnam",
});

export const metadata: Metadata = {
  title: `Andy Nguyễn, ${role}`,
  description: intro,
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
  openGraph: { type: "website", siteName: "Andy Nguyễn", title: `Andy Nguyễn, ${role}`, description: intro, images: { url: "/og.jpg", width: 1200, height: 630, alt: "Andy Nguyễn, Technical Leader / AI Engineer" } },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0a0c14" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={body.variable}>
      <body>{children}</body>
    </html>
  );
}
