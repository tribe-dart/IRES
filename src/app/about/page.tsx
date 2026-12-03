import type { CSSProperties } from "react";
import { PageShell } from "@/components/page-shell";
import { CallToAction } from "@/components/call-to-action";
import { metadataFor, StructuredData } from "@/lib/page-metadata";

export const metadata = metadataFor("about");

export default function Page() {
  return (
    <PageShell active="about" dark={true}>
      <StructuredData page="about" />
      <main id="main">
        <section className="hero">
          <div className="hero-media" aria-hidden="true">
            <picture>
              <source
                srcSet="/assets/img/african-facade.webp"
                type="image/webp"
              />
              <img
                src="/assets/img/african-facade.jpg"
                alt=""
                fetchPriority="high"
              />
            </picture>
          </div>
          <div className="shell">
            <p className="eyebrow" data-intro="">
              {"Who we are"}
            </p>
            <h1 data-split="">
              <span className="dim">{"Ancient Earth,"}</span>
              {" Engineered for the Future."}
            </h1>
            <p className="lede" data-intro="">
              {
                "Traditional earth building, brought up to date with modern engineering, testing and design."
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
          aria-label="Our values"
          style={{ paddingTop: "clamp(3rem,2rem + 3vw,5rem)" } as CSSProperties}
        >
          <div className="shell split">
            <p
              className="big"
              data-reveal=""
              style={{ fontSize: "1.2rem" } as CSSProperties}
            >
              {
                "And we don’t stop at the walls. Solar power, borehole water, biodigester sanitation, architecture, interiors, landscaping and flexible finance all come from one accountable team. Homes, schools, apartments and whole communities, complete from day one."
              }
            </p>
            <div>
              <p className="eyebrow" data-reveal="">
                {"Our values"}
              </p>
              <div className="chips" data-stagger="">
                <div className="chip">{"Sustainability"}</div>
                <div className="chip">{"Innovation"}</div>
                <div className="chip">{"Completeness"}</div>
                <div className="chip">{"Durability"}</div>
                <div className="chip">{"Craftsmanship"}</div>
                <div className="chip">{"Future-mindedness"}</div>
              </div>
            </div>
          </div>
        </section>
        <section
          className="section section-alt"
          aria-labelledby="heritage-title"
        >
          <div className="shell">
            <div className="section-head">
              <div>
                <p className="eyebrow" data-reveal="">
                  {"Heritage"}
                </p>
                <h2 id="heritage-title" data-split="">
                  <span className="dim">{"The oldest"}</span>
                  {" modern building material."}
                </h2>
                <p className="lede" data-reveal="">
                  {
                    "Rammed earth is made by compacting damp soil, layer by layer, inside a formwork. Each layer leaves a visible stripe, the strata you see in our logo. People have built this way for thousands of years, and some of those buildings are still standing."
                  }
                </p>
              </div>
            </div>
            <div className="timeline">
              <span className="timeline-fill" aria-hidden="true"></span>
              <ol>
                <li data-reveal="">
                  <span className="dot"></span>
                  <span className="when">{"4,000+ years ago"}</span>
                  <div>
                    <h3>{"China"}</h3>
                    <p>
                      {
                        "Neolithic towns protect themselves with hāngtǔ, walls of rammed earth."
                      }
                    </p>
                  </div>
                </li>
                <li data-reveal="">
                  <span className="dot"></span>
                  <span className="when">{"3rd century BCE on"}</span>
                  <div>
                    <h3>{"The Great Wall"}</h3>
                    <p>
                      {
                        "Early and western sections are built from rammed earth."
                      }
                    </p>
                  </div>
                </li>
                <li data-reveal="">
                  <span className="dot"></span>
                  <span className="when">{"Centuries"}</span>
                  <div>
                    <h3>{"Africa"}</h3>
                    <p>
                      {
                        "Earthen architecture shapes the continent, from the Ksar of Aït-Ben-Haddou in Morocco to the Asante traditional buildings of Ghana."
                      }
                    </p>
                  </div>
                </li>
                <li data-reveal="">
                  <span className="dot"></span>
                  <span className="when">{"12th to 20th century"}</span>
                  <div>
                    <h3>{"Fujian Tulou, China"}</h3>
                    <p>
                      {
                        "Great round communal homes of earth, now a UNESCO World Heritage Site."
                      }
                    </p>
                  </div>
                </li>
                <li data-reveal="">
                  <span className="dot"></span>
                  <span className="when">{"13th to 14th century"}</span>
                  <div>
                    <h3>{"The Alhambra, Spain"}</h3>
                    <p>
                      {
                        "Granada’s palace-fortress is built largely of tapial, rammed earth."
                      }
                    </p>
                  </div>
                </li>
                <li data-reveal="">
                  <span className="dot"></span>
                  <span className="when">{"1970s to today"}</span>
                  <div>
                    <h3>{"The modern revival"}</h3>
                    <p>
                      {
                        "Engineers in Australia and North America refine stabilised rammed earth: tested mixes, steel-reinforced where needed, built to code."
                      }
                    </p>
                  </div>
                </li>
                <li data-reveal="">
                  <span className="dot"></span>
                  <span className="when">{"2020s"}</span>
                  <div>
                    <h3>{"A Ghanaian resurgence"}</h3>
                    <p>
                      {
                        "From Prampram to Tamale, rammed earth is rising again all over Ghana."
                      }
                    </p>
                  </div>
                </li>
                <li className="now" data-reveal="">
                  <span className="dot"></span>
                  <span className="when">{"Now"}</span>
                  <div>
                    <h3>{"IRES, a step further"}</h3>
                    <p>
                      {
                        "IRES takes rammed earth deeper: engineered, solar-powered and complete, for homes, schools, apartments and whole communities across West Africa."
                      }
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>
        <section className="section" aria-labelledby="ghana-title">
          <div className="shell split top">
            <div>
              <p className="eyebrow" data-reveal="">
                {"A Ghanaian resurgence"}
              </p>
              <h2 id="ghana-title" data-split="">
                <span className="dim">{"Ghana is building with"}</span>
                {" earth again."}
              </h2>
            </div>
            <div>
              <p className="big" data-reveal="">
                {
                  "All over the country, rammed earth is making a powerful comeback. Homeowners, architects and builders are rediscovering what our ancestors always knew: earth keeps you cool, lasts for generations and belongs to the land."
                }
              </p>
              <div
                className="chips"
                data-stagger=""
                style={{ marginTop: "1.6rem" } as CSSProperties}
              >
                <div className="chip place">
                  {"Prampram"}
                  <small>{"Greater Accra coast"}</small>
                </div>
                <div className="chip place">
                  {"Aburi"}
                  <small>{"Eastern Region"}</small>
                </div>
                <div className="chip place">
                  {"Komenda"}
                  <small>{"Central Region"}</small>
                </div>
                <div className="chip place">
                  {"Kumasi"}
                  <small>{"Ashanti Region"}</small>
                </div>
                <div className="chip place">
                  {"Accra"}
                  <small>{"Greater Accra"}</small>
                </div>
                <div className="chip place">
                  {"Tamale"}
                  <small>{"Northern Region"}</small>
                </div>
              </div>
            </div>
          </div>
        </section>
        <CallToAction />
      </main>
    </PageShell>
  );
}
