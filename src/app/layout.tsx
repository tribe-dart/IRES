import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";
import "./chrome.css";

const archivo = localFont({
  src: "./fonts/Archivo-Variable.woff2",
  variable: "--font-archivo",
  display: "swap",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62.5% 125%" }],
});
const inter = localFont({
  src: "./fonts/Inter-Variable.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});
const mono = localFont({
  src: "./fonts/JetBrainsMono-Variable.woff2",
  variable: "--font-jetbrains",
  display: "swap",
  weight: "100 800",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://iresglobal.com"),
  icons: { icon: "/assets/logo/ires-icon.svg" },
};
export const viewport: Viewport = { themeColor: "#f1f2f3" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-GH"
      className={`js ${archivo.variable} ${inter.variable} ${mono.variable}`}
    >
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
      </head>
      <body>{children}</body>
    </html>
  );
}
