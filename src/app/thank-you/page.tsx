import type { CSSProperties } from "react";
import { PageShell } from "@/components/page-shell";
import { CallToAction } from "@/components/call-to-action";
import { metadataFor, StructuredData } from "@/lib/page-metadata";

export const metadata = metadataFor("thank-you");

export default function Page() {
  return (
    <PageShell active="thank-you" dark={false}>
      <StructuredData page="thank-you" />
      <main id="main">
        <section className="section utility-page">
          <div className="shell legal">
            <p className="eyebrow">{"Enquiry received"}</p>
            <h1>{"We have your note."}</h1>
            <p className="lede">
              {
                "Thank you for contacting IRES. Our team will review your enquiry and reply within one business day."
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
