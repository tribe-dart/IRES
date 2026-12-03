import type { ReactNode } from "react";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { PageEffects } from "./page-effects";

export function PageShell({
  active,
  dark = false,
  children,
}: {
  active: string;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={dark ? "hero-dark-top" : undefined}>
      <SiteHeader active={active} />
      {children}
      <SiteFooter />
      <PageEffects home={active === "index"} />
    </div>
  );
}
