import type { ReactNode } from "react";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { PageEffects } from "./page-effects";

export function PageShell({
  active,
  dark = false,
  compact = false,
  children,
}: {
  active: string;
  dark?: boolean;
  compact?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`site-frame${dark ? " hero-dark-top" : ""}${compact ? " home-frame" : ""}`}
    >
      <SiteHeader active={active} />
      {children}
      {compact ? (
        <footer className="compact-footer">
          <span>Accra, Ghana · Building across West Africa</span>
          <nav aria-label="Footer">
            <a href="mailto:contact@iresglobal.com">Email IRES</a>
            <a href="/privacy/">Privacy</a>
            <a href="/cookie-policy/">Cookies</a>
          </nav>
        </footer>
      ) : (
        <SiteFooter />
      )}
      <PageEffects home={active === "index"} />
    </div>
  );
}
