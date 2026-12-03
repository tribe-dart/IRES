import type { CSSProperties } from "react";
import { PageShell } from "@/components/page-shell";
import { CallToAction } from "@/components/call-to-action";
import { metadataFor, StructuredData } from "@/lib/page-metadata";

export const metadata = metadataFor("privacy");

export default function Page() {
  return (
    <PageShell active="privacy" dark={true}>
      <StructuredData page="privacy" />
      <main id="main">
        <section
          className="hero"
          style={{ minHeight: "52vh" } as CSSProperties}
        >
          <div className="hero-media" aria-hidden="true">
            <picture>
              <source
                srcSet="/assets/img/earth-texture.webp"
                type="image/webp"
              />
              <img
                src="/assets/img/earth-texture.jpg"
                alt=""
                fetchPriority="high"
              />
            </picture>
          </div>
          <div className="shell">
            <p className="eyebrow" data-intro="">
              {"Privacy policy · November 2026 · Version 2026-11-v1"}
            </p>
            <h1 data-split="">{"How we protect your data."}</h1>
          </div>
        </section>
        <div
          className="strata"
          style={{ background: "#21160e" } as CSSProperties}
          aria-hidden="true"
        >
          <svg className="s1" viewBox="0 0 2400 100" preserveAspectRatio="none">
            <path
              d="M0,30 Q75,20 150,30 T300,30 Q375,20 450,30 T600,30 Q675,20 750,30 T900,30 Q975,20 1050,30 T1200,30 Q1275,20 1350,30 T1500,30 Q1575,20 1650,30 T1800,30 Q1875,20 1950,30 T2100,30 Q2175,20 2250,30 T2400,30 L2400,100 L0,100 Z"
              fill="#4a3220"
            ></path>
          </svg>
          <svg className="s2" viewBox="0 0 2400 100" preserveAspectRatio="none">
            <path
              d="M0,52 Q75,43 150,52 T300,52 Q375,43 450,52 T600,52 Q675,43 750,52 T900,52 Q975,43 1050,52 T1200,52 Q1275,43 1350,52 T1500,52 Q1575,43 1650,52 T1800,52 Q1875,43 1950,52 T2100,52 Q2175,43 2250,52 T2400,52 L2400,100 L0,100 Z"
              fill="#8a5a33"
            ></path>
          </svg>
          <svg className="s3" viewBox="0 0 2400 100" preserveAspectRatio="none">
            <path
              d="M0,70 Q75,63 150,70 T300,70 Q375,63 450,70 T600,70 Q675,63 750,70 T900,70 Q975,63 1050,70 T1200,70 Q1275,63 1350,70 T1500,70 Q1575,63 1650,70 T1800,70 Q1875,63 1950,70 T2100,70 Q2175,63 2250,70 T2400,70 L2400,100 L0,100 Z"
              fill="#b98a58"
            ></path>
          </svg>
          <svg className="s1" viewBox="0 0 2400 100" preserveAspectRatio="none">
            <path
              d="M0,86 Q75,80 150,86 T300,86 Q375,80 450,86 T600,86 Q675,80 750,86 T900,86 Q975,80 1050,86 T1200,86 Q1275,80 1350,86 T1500,86 Q1575,80 1650,86 T1800,86 Q1875,80 1950,86 T2100,86 Q2175,80 2250,86 T2400,86 L2400,100 L0,100 Z"
              fill="var(--crust)"
            ></path>
          </svg>
        </div>
        <section
          className="section"
          style={{ paddingTop: "3rem" } as CSSProperties}
        >
          <div className="shell legal" data-reveal="">
            <h2>{"1. Who we are"}</h2>{" "}
            <p>
              {
                " Innovative Rammed Earth Solutions (IRES) is the data controller for enquiries submitted through "
              }
              <a href="https://iresglobal.com">{"iresglobal.com"}</a>
              {". We are based in Accra, Ghana. "}
            </p>{" "}
            <h2>{"2. What we collect and why"}</h2>{" "}
            <p>
              {
                " When you submit an enquiry form or message us, we collect only what is necessary to evaluate your project and reply: "
              }
            </p>{" "}
            <ul>
              {" "}
              <li>
                <strong>{"Contact details:"}</strong>
                {" Your name and phone number (and email address if provided)."}
              </li>{" "}
              <li>
                <strong>{"Project details:"}</strong>
                {
                  " Your country of residence, where you plan to build, your preferred project type (Residential, Commercial & Institutional, Developments, or Not sure yet), and your message note."
                }
              </li>{" "}
              <li>
                <strong>{"Proof of consent:"}</strong>
                {
                  " The date and time you agreed to this policy, and the consent wording version."
                }
              </li>{" "}
              <li>
                <strong>{"Technical context:"}</strong>
                {
                  " The page where the form was sent, campaign tags (UTM parameters), browser user agent, referrer, and a cryptographically hashed IP address. We never store raw IP addresses."
                }
              </li>{" "}
            </ul>{" "}
            <p>
              {
                " We do not collect identity documents, payment details, or personal sensitive data through our website forms. "
              }
            </p>{" "}
            <h2>{"3. Legal basis"}</h2>{" "}
            <p>
              {
                " The legal basis for processing your information is your explicit consent under Ghana’s Data Protection Act, 2012 (Act 843), given when you tick the consent checkbox on our form. "
              }
            </p>{" "}
            <h2>{"4. Who we share data with"}</h2>{" "}
            <p>
              {
                " IRES owns its leads and customer records. We do not sell or rent your information. We share data only with trusted infrastructure processors under contract: "
              }
            </p>{" "}
            <ul>
              {" "}
              <li>
                <strong>{"Amazon Web Services (AWS)"}</strong>
                {
                  " — Hosted in Ireland (eu-west-1) for our secure leads database and CRM integrations."
                }
              </li>{" "}
              <li>
                <strong>{"Resend"}</strong>
                {
                  " — For routing transactional enquiry alerts to our internal sales team."
                }
              </li>{" "}
              <li>
                <strong>{"Cloudflare"}</strong>
                {
                  " — For content delivery network caching, security headers, and Turnstile bot protection."
                }
              </li>{" "}
            </ul>{" "}
            <h2>{"5. How long we keep your data"}</h2>{" "}
            <p>
              {
                " We retain website enquiries for 24 months from the last contact date, unless you become an active client or enter into a construction agreement, in which case records are kept for project warranty and legal compliance. Unsolicited spam records are deleted after 90 days. "
              }
            </p>{" "}
            <h2>{"6. Your rights"}</h2>{" "}
            <p>
              {
                " Under Act 843, you have the right to request access to the personal data we hold about you, request corrections to inaccurate details, object to processing, or request deletion of your records. "
              }
            </p>{" "}
            <p>{" To exercise any of these rights, contact us at: "}</p>{" "}
            <ul>
              {" "}
              <li>
                {"Email: "}
                <a href="mailto:contact@iresglobal.com">
                  {"contact@iresglobal.com"}
                </a>
              </li>{" "}
              <li>
                {"WhatsApp: "}
                <a href="https://wa.me/233209669000?text=Hello%20IRES%2C%20I%20have%20a%20privacy%20question.">
                  {"+233 20 966 9000"}
                </a>
              </li>{" "}
              <li>{"Location: Accra, Ghana"}</li>{" "}
            </ul>{" "}
            <p>
              {
                " We verify that you control the contact phone number or email before sharing or removing records, and respond within 21 days. "
              }
            </p>{" "}
            <h2>{"7. Cookies"}</h2>{" "}
            <p>
              {
                " Our website is privacy-first. We use cookieless analytics and do not set tracking or advertising cookies. For more details, see our "
              }
              <a href="/cookie-policy.html">{"Cookie policy"}</a>
              {". "}
            </p>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
