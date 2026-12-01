import type { Metadata } from "next";
import { Schibsted_Grotesk, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "optional",
});

const splineMono = Spline_Sans_Mono({
  variable: "--font-spline-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "optional",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://flynncoutts.com"),
  title: "David Flynn-Coutts | Senior Product Manager",
  description:
    "Auckland product manager with eight years in telecommunications and health technology, including NHS AI and clinical integrations.",
  keywords: [
    "Product Manager",
    "Senior Product Manager",
    "Health Tech",
    "Telecommunications",
    "Auckland",
    "New Zealand",
    "David Flynn-Coutts",
  ],
  authors: [{ name: "David Flynn-Coutts" }],
  creator: "David Flynn-Coutts",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://flynncoutts.com",
    title: "David Flynn-Coutts | Senior Product Manager",
    description:
      "Auckland product manager with eight years in telecommunications and health technology, including NHS AI and clinical integrations.",
    siteName: "David Flynn-Coutts Portfolio",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 800,
        alt: "David Flynn-Coutts",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "David Flynn-Coutts | Senior Product Manager",
    description:
      "Auckland product manager with eight years in telecommunications and health technology.",
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${schibsted.variable} ${splineMono.variable}`}>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
