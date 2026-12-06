import type { Metadata } from "next";

const title = "A learning partner for your child";
const description =
  "A learning partner for your child. School practice, safe curiosity, and a parent summary of topics and safety redirects. Participant in the Create AI Agents Championship.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/website" },
  openGraph: {
    title: `${title} · Wondrix`,
    description,
    url: "/website",
    siteName: "Wondrix",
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
    title: `${title} · Wondrix`,
    description,
    images: ["/og.png"],
  },
};

export default function WebsiteLayout({ children }: LayoutProps<"/website">) {
  return children;
}
