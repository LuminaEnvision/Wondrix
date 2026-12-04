import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { AppProviders } from "@/components/AppProviders";
import "./globals.css";

// Self-hosted so CI does not fetch Google Fonts. next/font/google builds fail
// when Google returns extensionless kit URLs (vercel/next.js#99114).
const display = localFont({
  src: "./fonts/fraunces.woff2",
  variable: "--font-display",
  weight: "500 700",
  display: "swap",
});

const body = localFont({
  src: "./fonts/nunito.woff2",
  variable: "--font-body",
  weight: "400 800",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://wondrix.app";

const siteTitle = "Wondrix";
const siteDescription =
  "A learning partner for your child. Gentle school practice, safe curiosity questions, and a clear view for parents, without scary scores.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s · Wondrix",
  },
  description: siteDescription,
  applicationName: "Wondrix",
  keywords: [
    "Wondrix",
    "AI tutor",
    "home learning",
    "school practice",
    "parents",
    "Dubai Create",
    "Best Societal AI Agent",
  ],
  authors: [{ name: "Wondrix" }],
  creator: "Wondrix",
  appleWebApp: { capable: true, title: "Wondrix", statusBarStyle: "default" },
  icons: { icon: "/icons/icon-192.png", apple: "/icons/apple-touch-icon.png" },
  alternates: { canonical: "/" },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: "Wondrix",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Wondrix: School · Wonder · Grow",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#1f6f68",
  width: "device-width",
  initialScale: 1,
  // Kids tap fast: no accidental zoom on double tap, but pinch-zoom stays allowed (accessibility).
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
