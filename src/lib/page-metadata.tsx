import type { Metadata } from "next";
import data from "./page-data.json";

export type PageName = keyof typeof data;

export function metadataFor(page: PageName): Metadata {
  const entry = data[page];
  return {
    title: entry.title,
    description: entry.description,
    alternates: { canonical: entry.canonical },
    robots: { index: !entry.noindex, follow: true },
    openGraph: {
      title: entry.title,
      description: entry.description,
      url: entry.canonical,
      siteName: "IRES",
      locale: "en_GH",
      type: "website",
      images: [{ url: "/assets/img/og.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description: entry.description,
      images: ["/assets/img/og.png"],
    },
  };
}

export function StructuredData({ page }: { page: PageName }) {
  const schema = data[page].schema;
  return schema ? (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  ) : null;
}
