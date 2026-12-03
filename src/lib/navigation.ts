export const navigation = [
  { slug: "why-ires", label: "Why IRES?" },
  { slug: "how-we-create-value", label: "How we create value" },
  { slug: "what-we-build", label: "What we build" },
  { slug: "financing", label: "Financing" },
  { slug: "about", label: "About" },
  { slug: "contact", label: "Contact" },
] as const;

export const legacyDestinations: Record<string, string> = {
  "#why-ires": "/why-ires/",
  "#how-we-create-value": "/how-we-create-value/",
  "#what-we-build": "/what-we-build/",
  "#ways-to-own": "/financing/",
  "#about-ires": "/about/",
  "#start": "/contact/",
  "#why-rammed-earth": "/why-ires/",
  "#solutions": "/how-we-create-value/",
  "#who-we-build-for": "/what-we-build/",
  "#finance": "/financing/",
  "#about": "/about/",
  "#our-philosophy": "/about/",
  "#contact": "/contact/",
  "#heritage": "/about/#heritage-title",
  "#ghana": "/about/#ghana-title",
  "#work": "/what-we-build/#trad-title",
  "#process": "/how-we-create-value/#how-title",
  "#problems": "/why-ires/#ghana-title",
  "#closing-summary": "/why-ires/#partner-title",
};

export function legacyDestination(href: string): string | null {
  const current = new URL(href);
  const homepage = current.pathname === "/index.html" ? "/" : current.pathname;
  if (current.hash === "#top") return homepage + current.search;
  const target = legacyDestinations[current.hash];
  if (!target)
    return current.pathname === "/index.html"
      ? "/" + current.search + current.hash
      : null;
  const destination = new URL(target, current);
  destination.search = current.search;
  return destination.href;
}

export function campaignLink(href: string, currentHref: string): string {
  const current = new URL(currentHref);
  const target = new URL(href, current);
  if (href.startsWith("#") || target.origin !== current.origin) return href;
  for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
    const value = current.searchParams.get(key);
    if (value && !target.searchParams.has(key))
      target.searchParams.set(key, value);
  }
  return target.pathname + target.search + target.hash;
}
