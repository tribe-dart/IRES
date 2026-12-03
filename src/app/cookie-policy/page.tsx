import type { CSSProperties } from "react";
import { PageShell } from "@/components/page-shell";
import { CallToAction } from "@/components/call-to-action";
import { metadataFor, StructuredData } from "@/lib/page-metadata";

export const metadata = metadataFor("cookie-policy");

export default function Page() {
  return (
    <PageShell active="cookie-policy" dark={true}>
      <StructuredData page="cookie-policy" />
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
              {"Cookie policy · November 2026"}
            </p>
            <h1 data-split="">{"Cookies & Local Storage"}</h1>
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
            <p>
              {
                " The IRES website is built to be fast, respectful and honest about your privacy. "
              }
            </p>{" "}
            <h2>{"No tracking cookies"}</h2>{" "}
            <p>
              {
                " We do not use advertising trackers, marketing cookies, or cross-site fingerprinting scripts. Our website metrics are powered by privacy-friendly, cookieless analytics that count general visits and page interactions without placing cookies on your device or collecting personal identifiers. "
              }
            </p>{" "}
            <h2>{"Strictly necessary technical storage"}</h2>{" "}
            <p>
              {
                " When you submit an enquiry form, Cloudflare Turnstile may store temporary technical security tokens in memory or technical session storage solely to distinguish legitimate human submissions from automated spam bots without puzzle captchas. "
              }
            </p>{" "}
            <p>
              {
                " The interactive features on our site (such as reveal panels and navigation states) run entirely in browser memory and do not persist to cookies. "
              }
            </p>{" "}
            <h2>{"Questions"}</h2>{" "}
            <p>
              {
                " If you have any questions regarding our storage practices, please write to "
              }
              <a href="mailto:contact@iresglobal.com">
                {"contact@iresglobal.com"}
              </a>
              {" or WhatsApp us at "}
              <a href="https://wa.me/233209669000">{"+233 20 966 9000"}</a>
              {". "}
            </p>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
