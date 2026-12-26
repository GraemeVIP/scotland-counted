import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import Analytics from "@/components/Analytics";
import Script from "next/script";
import VercelAnalytics from "@/components/VercelAnalytics";

/**
 * Root layout: document shell, fonts and theme only. Site chrome
 * (header, footer, grain) lives in the (site) route group so that
 * embed routes can render bare inside other people's pages.
 */

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

/* One italic serif, used sparingly for a single phrase in a heading. */
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-text",
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono-face",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Poverty in Scotland Explained Clearly`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.author.name, url: site.author.url }],
  creator: site.author.name,
  /* The site publishes itself. The consultancy is the author's employer. */
  publisher: site.name,
  alternates: {
    canonical: site.url,
    types: { "application/rss+xml": `${site.url}/feed.xml` },
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    url: site.url,
    title: `${site.name} | Poverty in Scotland Explained Clearly`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false },
  ...(site.analytics.googleSiteVerification
    ? { verification: { google: site.analytics.googleSiteVerification } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#0e56c4",
  width: "device-width",
  initialScale: 1,
};

const BOOT_SCRIPT = `
try{var t=localStorage.getItem('theme');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}
try{
  var ok = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
        && document.visibilityState === 'visible';
  if(ok){
    document.documentElement.classList.add('anim');
    setTimeout(function(){document.documentElement.classList.remove('anim')}, 2600);
  }
}catch(e){}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The attribute tells Next.js to turn off the CSS smooth scroll while it
    // resets the scroll on a page change. Without it, the reset animates and
    // can carry the reader to the bottom of the new page instead of the top.
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geist.variable} ${instrumentSerif.variable} ${geistMono.variable}`}
    >
      <head>
        <Script id="theme-boot" strategy="beforeInteractive">
          {BOOT_SCRIPT}
        </Script>
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
        {process.env.NODE_ENV === "production" && <VercelAnalytics />}
      </body>
    </html>
  );
}
