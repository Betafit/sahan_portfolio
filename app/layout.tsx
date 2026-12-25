import type { Metadata } from "next";
import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/inter/index.css";
import { site } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.brand} | ${site.name}, Personal Trainer & Actor in London`,
  description: site.seoDescription,
  openGraph: {
    title: `${site.brand} | ${site.name}, Personal Trainer & Actor`,
    description: site.seoDescription,
    type: "website",
    locale: "en_GB",
  },
};

// Runs before the page paints, so there is no flash of the wrong theme.
// Uses the visitor's saved choice, otherwise their device setting.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
