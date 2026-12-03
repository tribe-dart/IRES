import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://iresglobal.com"),
  icons: { icon: "/assets/logo/ires-icon.svg" },
};
export const viewport: Viewport = { themeColor: "#21160e" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GH" className="js">
      <head>
        <noscript>
          <style>{`
          html.js .site-header { position: relative; background: var(--crust); }
          html.js .header-inner { flex-wrap: wrap; height: auto; padding-block: 1rem; }
          html.js .nav, html.js .nav-links { display: flex; flex-wrap: wrap; }
          html.js .menu-toggle { display: none; }
          html.js .site-header .brand-name b, html.js .site-header .nav-links a { color: var(--ink); }
        `}</style>
        </noscript>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
