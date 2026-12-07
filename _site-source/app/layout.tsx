import type { Metadata } from "next";
import { SITE_URL } from "./lib/identity";
import "./globals.css";
import LiveMotion from "./components/LiveMotion";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Alon Gorenshtein, MD — Physician-Scientist & AI Engineer",
  description: "Alon Gorenshtein, MD, studies uncertainty in neurology, from clinical AI decisions to signs of awareness after brain injury and authorship in brain–computer interfaces.",
  alternates: { canonical: `${SITE_URL}/` },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "Alon Gorenshtein, MD — Physician-Scientist & AI Engineer",
    description: "Alon Gorenshtein, MD, studies uncertainty in neurology, from clinical AI decisions to signs of awareness after brain injury and authorship in brain–computer interfaces.",
    type: "website", url: `${SITE_URL}/`, siteName: "Alon Gorenshtein, MD",
    images: [{ url: `${SITE_URL}/og.png`, width: 1200, height: 630, alt: "Alon Gorenshtein, MD — Physician-scientist and AI engineer" }],
  },
  twitter: { card: "summary_large_image", title: "Alon Gorenshtein, MD — Physician-Scientist & AI Engineer", description: "Alon Gorenshtein, MD, studies uncertainty in neurology, from clinical AI decisions to signs of awareness after brain injury and authorship in brain–computer interfaces.", images: [`${SITE_URL}/og.png`] },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: `(() => {
    let theme;
    try { theme = localStorage.getItem("alon-theme"); } catch {}
    if (theme !== "light" && theme !== "dark") {
      theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    document.documentElement.dataset.theme = theme;
  })();` }} /></head><body><LiveMotion />{children}</body></html>;
}
