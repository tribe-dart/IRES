import type { CSSProperties } from "react";
import { PageShell } from "@/components/page-shell";
import { CallToAction } from "@/components/call-to-action";
import { metadataFor, StructuredData } from "@/lib/page-metadata";

export const metadata = metadataFor("why-ires");

export default function Page() {
  return (
    <PageShell active="why-ires" dark={true}>
      <StructuredData page="why-ires" />
      <main id="main">
        <section className="hero">
          <div className="hero-media" aria-hidden="true">
            <picture>
              <source
                srcSet="/assets/img/earthen-arch.webp"
                type="image/webp"
              />
              <img
                src="/assets/img/earthen-arch.jpg"
                alt=""
                fetchPriority="high"
              />
            </picture>
          </div>
          <div className="shell">
            <p className="eyebrow" data-intro="">
              {"Why rammed earth"}
            </p>
            <h1 data-split="">
              <span className="dim">{"Cooler, stronger,"}</span>
              {" kinder to the planet."}
            </h1>
            <p className="lede" data-intro="">
              {
                "Rammed earth is made by compacting damp soil, layer by layer, inside a formwork. The natural earth strata are the finish. We test and stabilise the mix with modern structural engineering to deliver lasting performance across West Africa."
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
          aria-label="Benefits of rammed earth"
          style={{ paddingTop: "clamp(3rem,2rem + 3vw,5rem)" } as CSSProperties}
        >
          <div className="shell">
            <div className="grid grid-3" data-stagger="">
              <article className="card">
                <span className="num">{"01"}</span>
                <h3>{"Naturally cool"}</h3>
                <p>
                  {
                    "Thick earth walls absorb the day’s heat and release it slowly, so rooms stay comfortable with less air-conditioning."
                  }
                </p>
              </article>
              <article className="card">
                <span className="num">{"02"}</span>
                <h3>{"Low carbon"}</h3>
                <p>
                  {
                    "Built mostly from soil on or near the site. Nothing is fired, and only a small amount of cement is used to stabilise the mix."
                  }
                </p>
              </article>
              <article className="card">
                <span className="num">{"03"}</span>
                <h3>{"Built for generations"}</h3>
                <p>
                  {
                    "Dense, solid walls that grow more beautiful with age. Some earth buildings have stood for centuries."
                  }
                </p>
              </article>
              <article className="card">
                <span className="num">{"04"}</span>
                <h3>{"Fire & pest resistant"}</h3>
                <p>
                  {
                    "Earth doesn’t burn, and solid walls give termites and pests nothing to eat."
                  }
                </p>
              </article>
              <article className="card">
                <span className="num">{"05"}</span>
                <h3>{"Mould resistant & healthy"}</h3>
                <p>
                  {
                    "Breathable earth walls balance indoor humidity, so damp and mould struggle to take hold. Their mass also blocks outside noise."
                  }
                </p>
              </article>
              <article className="card">
                <span className="num">{"06"}</span>
                <h3>{"Low maintenance"}</h3>
                <p>
                  {
                    "Unlike concrete and block, there’s no endless cycle of patching cracks, re-plastering and repainting. The natural earth strata are the finish."
                  }
                </p>
              </article>
            </div>
          </div>
        </section>
        <section
          className="section section-alt"
          aria-label="Rammed earth architecture"
        >
          <div className="shell pair">
            <figure data-img="" data-cursor="view">
              <picture>
                <source
                  srcSet="/assets/img/arch-interior.webp"
                  type="image/webp"
                />
                <img
                  src="/assets/img/arch-interior.jpg"
                  alt="Interior of an earth-walled gallery with a tall curved arch and soft daylight"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </figure>
            <figure data-img="" data-cursor="view" data-speed="1.4">
              <picture>
                <source
                  srcSet="/assets/img/earthen-arch.webp"
                  type="image/webp"
                />
                <img
                  src="/assets/img/earthen-arch.jpg"
                  alt="Tall rammed earth wall with a deep arch opening catching low sunlight"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </figure>
          </div>
        </section>
        <section className="section" aria-labelledby="ghana-title">
          <div className="shell">
            <div className="section-head">
              <div>
                <p className="eyebrow" data-reveal="">
                  {"Building in Ghana today"}
                </p>
                <h2 id="ghana-title" data-split="">
                  <span className="dim">{"We know what keeps you"}</span>
                  {" up at night."}
                </h2>
                <p className="lede" data-reveal="">
                  {
                    "Building in West Africa comes with clear challenges. IRES brings one accountable team and engineered solutions so you never have to navigate them alone."
                  }
                </p>
              </div>
            </div>
            <div className="grid grid-4" data-stagger="">
              <article className="card">
                <span className="tag">{"The problem"}</span>
                <h3>{"Hot homes, high cooling bills"}</h3>
                <p>
                  <strong>{"The IRES answer:"}</strong>
                  {" Thick rammed-earth walls keep interiors naturally cool."}
                </p>
              </article>
              <article className="card">
                <span className="tag">{"The problem"}</span>
                <h3>{"Dumsor and noisy generators"}</h3>
                <p>
                  <strong>{"The IRES answer:"}</strong>
                  {
                    " Solar with battery storage, as your main power or as backup. No more fumes, noise or fuel runs."
                  }
                </p>
              </article>
              <article className="card">
                <span className="tag">{"The problem"}</span>
                <h3>{"Irregular water supply"}</h3>
                <p>
                  <strong>{"The IRES answer:"}</strong>
                  {" Your own borehole and storage, so taps keep running."}
                </p>
              </article>
              <article className="card">
                <span className="tag">{"The problem"}</span>
                <h3>{"Septic tanks that fill and smell"}</h3>
                <p>
                  <strong>{"The IRES answer:"}</strong>
                  {" Biodigester sanitation that breaks waste down naturally."}
                </p>
              </article>
              <article className="card">
                <span className="tag">{"The problem"}</span>
                <h3>{"Building from abroad"}</h3>
                <p>
                  <strong>{"The IRES answer:"}</strong>
                  {
                    " One accountable team, milestone payments and regular progress reports, so diaspora clients always know where their money is."
                  }
                </p>
              </article>
              <article className="card">
                <span className="tag">{"The problem"}</span>
                <h3>{"Too many contractors"}</h3>
                <p>
                  <strong>{"The IRES answer:"}</strong>
                  {
                    " Design, build, energy, water, interiors and landscaping, all under one contract."
                  }
                </p>
              </article>
              <article className="card">
                <span className="tag">{"The problem"}</span>
                <h3>{"Cost overruns and delays"}</h3>
                <p>
                  <strong>{"The IRES answer:"}</strong>
                  {
                    " Clear estimates up front and a fixed payment schedule tied to finished work."
                  }
                </p>
              </article>
              <article className="card">
                <span className="tag">{"The problem"}</span>
                <h3>{"Paying for it all at once"}</h3>
                <p>
                  <strong>{"The IRES answer:"}</strong>
                  {
                    " Flexible payment plans on IRES homes, plus developer finance and our banking partners."
                  }
                </p>
              </article>
            </div>
          </div>
        </section>
        <section
          className="section section-alt"
          aria-labelledby="partner-title"
        >
          <div className="shell">
            <div className="section-head">
              <div>
                <p className="eyebrow" data-reveal="">
                  {"One partner. One home."}
                </p>
                <h2 id="partner-title" data-split="">
                  <span className="dim">{"Built from the earth,"}</span>
                  {" powered by the sun."}
                </h2>
                <p className="lede" data-reveal="">
                  {
                    "One accountable team, milestone payments, solar power, your own water, and walls built to last generations across Ghana and West Africa."
                  }
                </p>
              </div>
            </div>
            <div className="card partner-card" data-reveal="">
              <ul className="partner-list">
                <li>
                  <span className="num">{"01"}</span>
                  <h3>{"Walls that last generations"}</h3>
                  <p>
                    {"Cool, mould-resistant, low-maintenance rammed earth."}
                  </p>
                </li>
                <li>
                  <span className="num">{"02"}</span>
                  <h3>{"Power from the sun"}</h3>
                  <p>{"No dumsor, no generator noise or fumes."}</p>
                </li>
                <li>
                  <span className="num">{"03"}</span>
                  <h3>{"Your own water"}</h3>
                  <p>{"Borehole supply and clean biodigester sanitation."}</p>
                </li>
                <li>
                  <span className="num">{"04"}</span>
                  <h3>{"Designed and finished"}</h3>
                  <p>
                    {"Architecture, interiors and landscaping in one contract."}
                  </p>
                </li>
                <li>
                  <span className="num">{"05"}</span>
                  <h3>{"Finance that fits"}</h3>
                  <p>{"Up to 15 years, interest-free plans or a mortgage."}</p>
                </li>
                <li>
                  <span className="num">{"06"}</span>
                  <h3>{"Kinder to the planet"}</h3>
                  <p>{"Local earth, clean energy, lower emissions."}</p>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <CallToAction />
      </main>
    </PageShell>
  );
}
