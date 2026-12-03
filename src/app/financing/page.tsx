import type { CSSProperties } from "react";
import { PageShell } from "@/components/page-shell";
import { CallToAction } from "@/components/call-to-action";
import { metadataFor, StructuredData } from "@/lib/page-metadata";

export const metadata = metadataFor("financing");

export default function Page() {
  return (
    <PageShell active="financing" dark={true}>
      <StructuredData page="financing" />
      <main id="main">
        <section className="hero">
          <div className="hero-media" aria-hidden="true">
            <picture>
              <source
                srcSet="/assets/img/ochre-compound.webp"
                type="image/webp"
              />
              <img
                src="/assets/img/ochre-compound.jpg"
                alt=""
                fetchPriority="high"
              />
            </picture>
          </div>
          <div className="shell">
            <p className="eyebrow" data-intro="">
              {"Financing"}
            </p>
            <h1 data-split="">
              <span className="dim">{"Four ways to own your"}</span>
              {" piece of earth."}
            </h1>
            <p className="lede" data-intro="">
              {
                "We work with you to make funding straightforward, transparent and structured around real project milestones."
              }
            </p>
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
          aria-label="Financing options"
          style={{ paddingTop: "clamp(3rem,2rem + 3vw,5rem)" } as CSSProperties}
        >
          <div className="shell">
            <div className="grid grid-4" data-stagger="">
              <article className="finance-card card">
                <span className="kicker">{"Up to 15 years"}</span>
                <h3>{"Developer finance"}</h3>
                <p>
                  {
                    "Spread the cost of your IRES home over up to 15 years, financed directly with us."
                  }
                </p>
              </article>
              <article className="finance-card card">
                <span className="kicker">{"Interest-free"}</span>
                <h3>{"Interest-free payment plans"}</h3>
                <p>
                  {"Pay in instalments over a shorter term, with no interest."}
                </p>
              </article>
              <article className="finance-card card">
                <span className="kicker">{"Construction financing"}</span>
                <h3>{"Milestone billing"}</h3>
                <p>
                  {
                    "Building on your own land? Pay in stages as each phase of work is completed and signed off."
                  }
                </p>
              </article>
              <article className="finance-card card">
                <span className="kicker">{"With banking partners"}</span>
                <h3>{"Mortgage with banking partners"}</h3>
                <p>
                  {
                    "We streamline the process with our banking partners, so getting a mortgage is effortless."
                  }
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="section section-alt" aria-labelledby="how-title">
          <div className="shell">
            <div className="section-head">
              <div>
                <p className="eyebrow" data-reveal="">
                  {"How IRES works"}
                </p>
                <h2 id="how-title" data-split="">
                  <span className="dim">{"Clear stages,"}</span>
                  {" connected decisions."}
                </h2>
                <p className="lede" data-reveal="">
                  {
                    "From first conversation to moving in, every step is coordinated by one accountable team."
                  }
                </p>
              </div>
            </div>
            <div className="grid grid-4" data-stagger="">
              <article className="card">
                <span className="num">{"01"}</span>
                <h3>{"Tell us about your land"}</h3>
                <p>{"Your land, your family and your dream."}</p>
              </article>
              <article className="card">
                <span className="num">{"02"}</span>
                <h3>{"We design the whole"}</h3>
                <p>
                  {
                    "Architecture, energy, water and sanitation planned together, with clear estimates up front."
                  }
                </p>
              </article>
              <article className="card">
                <span className="num">{"03"}</span>
                <h3>{"We build in stages"}</h3>
                <p>
                  {
                    "Milestone payments tied to finished work, with regular progress reports."
                  }
                </p>
              </article>
              <article className="card">
                <span className="num">{"04"}</span>
                <h3>{"You move in"}</h3>
                <p>{"A finished home, not a shell."}</p>
              </article>
            </div>
          </div>
        </section>
        <CallToAction />
      </main>
    </PageShell>
  );
}
