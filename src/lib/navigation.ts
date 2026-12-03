export const navigation = [
  { slug: "why-ires", label: "Why IRES?" },
  { slug: "how-we-create-value", label: "How we create value" },
  { slug: "what-we-build", label: "What we build" },
  { slug: "financing", label: "Financing" },
  { slug: "about", label: "About" },
  { slug: "contact", label: "Contact" },
] as const;

export const legacyDestinations: Record<string, string> = {
  "#why-ires": "why-ires.html",
  "#how-we-create-value": "how-we-create-value.html",
  "#what-we-build": "what-we-build.html",
  "#ways-to-own": "financing.html",
  "#about-ires": "about.html",
  "#start": "contact.html",
  "#why-rammed-earth": "why-ires.html",
  "#solutions": "how-we-create-value.html",
  "#who-we-build-for": "what-we-build.html",
  "#finance": "financing.html",
  "#about": "about.html",
  "#our-philosophy": "about.html",
  "#contact": "contact.html",
  "#heritage": "about.html#heritage-title",
  "#ghana": "about.html#ghana-title",
  "#work": "what-we-build.html#trad-title",
  "#process": "how-we-create-value.html#how-title",
  "#problems": "why-ires.html#ghana-title",
  "#closing-summary": "why-ires.html#partner-title",
};

export function legacyDestination(href: string): string | null {
  const current = new URL(href);
  if (current.hash === "#top") return current.pathname + current.search;
  const target = legacyDestinations[current.hash];
  if (!target) return null;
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
