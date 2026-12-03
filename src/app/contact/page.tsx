import type { CSSProperties } from "react";
import { PageShell } from "@/components/page-shell";
import { CallToAction } from "@/components/call-to-action";
import { metadataFor, StructuredData } from "@/lib/page-metadata";
import { ContactForm } from "@/components/contact-form";

export const metadata = metadataFor("contact");

export default function Page() {
  return (
    <PageShell active="contact" dark={false}>
      <StructuredData page="contact" />
      <main id="main">
        <section className="contact-hero">
          <div className="shell contact-grid">
            <div>
              <p className="eyebrow" data-intro="">
                {"Begin your home"}
              </p>
              <h1 data-split="">
                <span className="dim">{"Let’s build"}</span>
                {" your home."}
              </h1>
              <p className="lede" data-intro="">
                {
                  "Tell us about your land, your family and your dream. We’ll handle the rest."
                }
              </p>
              <ol className="steps" data-stagger="">
                <li>
                  <span className="n">{"1"}</span>
                  {"We read your note and study the site."}
                </li>
                <li>
                  <span className="n">{"2"}</span>
                  {"We come back with the questions that matter."}
                </li>
                <li>
                  <span className="n">{"3"}</span>
                  {"You get a first view of the systems that fit."}
                </li>
              </ol>
              <dl className="facts" data-reveal="">
                <div>
                  <dt>{"Location"}</dt>
                  <dd>{"Accra, Ghana"}</dd>
                </div>
                <div>
                  <dt>{"Phone / WhatsApp"}</dt>
                  <dd>
                    <a href="https://wa.me/233209669000">
                      {"+233 20 966 9000"}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>{"Email"}</dt>
                  <dd>
                    <a href="mailto:contact@iresglobal.com">
                      {"contact@iresglobal.com"}
                    </a>
                  </dd>
                </div>
              </dl>
              <a
                className="btn btn-ghost"
                data-reveal=""
                href="https://wa.me/233209669000?text=Hello%20IRES%2C%20I%20would%20like%20to%20talk%20about%20building%20a%20home."
                target="_blank"
                rel="noopener"
              >
                {"Message us on WhatsApp"}
              </a>
            </div>
            <div className="form-card" data-intro="">
              <h2>{"Tell us about your project"}</h2>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
