
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dealzz | Discover Deals, Compare Prices",
    template: "%s | Dealzz",
  },
  description:
    "Discover trending products, compare prices across stores, and find the best deals on Dealzz.",
  applicationName: "Dealzz",
  keywords: [
    "Dealzz",
    "online deals",
    "product deals",
    "price comparison",
    "electronics deals",
    "shopping deals",
    "best online offers",
    "trending products",
  ],
  openGraph: {
    title: "Dealzz | Discover Deals, Compare Prices",
    description:
      "Discover trending products, compare prices across stores, and find the best deals on Dealzz.",
    siteName: "Dealzz",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dealzz | Discover Deals, Compare Prices",
    description:
      "Discover trending products, compare prices across stores, and find the best deals on Dealzz.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111111",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#111111]">
        {children}
      </body>
    </html>
  );
}
