import type { CSSProperties } from "react";
import { PageShell } from "@/components/page-shell";
import { CallToAction } from "@/components/call-to-action";
import { metadataFor, StructuredData } from "@/lib/page-metadata";

export const metadata = metadataFor("404");

export default function Page() {
  return (
    <PageShell active="404" dark={false}>
      <StructuredData page="404" />
      <main id="main">
        <section className="section utility-page">
          <div className="shell legal">
            <p className="eyebrow">{"Page not found"}</p>
            <h1>{"This path ends here."}</h1>
            <p className="lede">
              {
                "We could not find that page. Explore what we build, or talk to our team about your project."
              }
            </p>
            <div className="btn-row">
              <a className="btn btn-primary" href="/index.html">
                {"Return home"}
              </a>
              <a className="btn btn-ghost" href="/contact.html">
                {"Contact IRES"}
              </a>
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
