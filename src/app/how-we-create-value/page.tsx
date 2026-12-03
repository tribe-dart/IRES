import type { CSSProperties } from "react";
import { PageShell } from "@/components/page-shell";
import { CallToAction } from "@/components/call-to-action";
import { metadataFor, StructuredData } from "@/lib/page-metadata";

export const metadata = metadataFor("how-we-create-value");

export default function Page() {
  return (
    <PageShell active="how-we-create-value" dark={true}>
      <StructuredData page="how-we-create-value" />
      <main id="main">
        <section className="hero">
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
              {"How we create value"}
            </p>
            <h1 data-split="">
              <span className="dim">
                {"More than walls. Everything a home needs to"}
              </span>
              {" live well."}
            </h1>
            <p className="lede" data-intro="">
              {
                "Choose a single service or the full package. Either way, it’s one team, one contract and one point of contact."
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
          aria-label="Services"
          style={{ paddingTop: "clamp(3rem,2rem + 3vw,5rem)" } as CSSProperties}
        >
          <div className="shell">
            <div className="grid grid-4" data-stagger="">
              <article className="card">
                <span className="num">{"01"}</span>
                <h3>{"Construction"}</h3>
                <p>
                  {
                    "Stabilised rammed-earth walls, structure and roofing, tested and engineered."
                  }
                </p>
              </article>
              <article className="card">
                <span className="num">{"02"}</span>
                <h3>{"Energy"}</h3>
                <p>
                  {
                    "Solar as primary power or backup. No dumsor, no generator fumes."
                  }
                </p>
              </article>
              <article className="card">
                <span className="num">{"03"}</span>
                <h3>{"Water"}</h3>
                <p>
                  {"Borehole drilling, storage and pumping for steady supply."}
                </p>
              </article>
              <article className="card">
                <span className="num">{"04"}</span>
                <h3>{"Sanitation"}</h3>
                <p>{"Biodegradable biodigester septic systems."}</p>
              </article>
              <article className="card">
                <span className="num">{"05"}</span>
                <h3>{"Design"}</h3>
                <p>{"Architecture, engineering and master planning."}</p>
              </article>
              <article className="card">
                <span className="num">{"06"}</span>
                <h3>{"Décor & botanicals"}</h3>
                <p>{"Interiors, finishes, furnishing and landscaping."}</p>
              </article>
              <article className="card">
                <span className="num">{"07"}</span>
                <h3>{"Financing"}</h3>
                <p>
                  {
                    "Developer finance, interest-free payment plans, milestone billing, and mortgages with banking partners."
                  }
                </p>
              </article>
              <article className="card">
                <span className="num">{"08"}</span>
                <h3>{"Developments"}</h3>
                <p>
                  {"Eco-friendly, sustainable communities ready for move-in."}
                </p>
              </article>
            </div>
          </div>
        </section>
        <section
          className="section section-alt"
          aria-label="Services in detail"
        >
          <div className="shell detail">
            <aside className="detail-index" aria-label="In detail">
              <p className="eyebrow">{"In detail"}</p>
              <ul>
                <li>
                  <a href="#energy">{"02 Energy"}</a>
                </li>
                <li>
                  <a href="#water">{"03 Water"}</a>
                </li>
                <li>
                  <a href="#sanitation">{"04 Sanitation"}</a>
                </li>
                <li>
                  <a href="#design">{"05 Design"}</a>
                </li>
                <li>
                  <a href="#decor">{"06 Décor & botanicals"}</a>
                </li>
              </ul>
            </aside>
            <div className="detail-body">
              <article id="energy">
                <p className="eyebrow" data-reveal="">
                  {"02 · Energy"}
                </p>
                <h2 data-split="">
                  <span className="dim">{"Powered by the sun."}</span>
                  {" Free from dumsor."}
                </h2>
                <figure className="detail-media" data-img="" data-cursor="view">
                  <picture>
                    <source
                      srcSet="/assets/img/earth-glowing-dusk.webp"
                      type="image/webp"
                    />
                    <img
                      src="/assets/img/earth-glowing-dusk.jpg"
                      alt="Earth-sheltered building glowing with warm light against a blue dusk hillside"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </figure>
                <p data-reveal="">
                  {
                    "Every IRES home runs on solar: panels, battery storage and a hybrid inverter that keep the lights, fans and fridge running day and night. Choose solar as your main power source or as backup to the grid. Either way, you can retire the petrol or diesel generator, along with its fumes, noise and fuel bills."
                  }
                </p>
                <div className="points" data-stagger="">
                  <div>
                    <b>{"Solar as primary"}</b>
                    {
                      "Run fully off-grid on your own clean power. No monthly electricity bill."
                    }
                  </div>
                  <div>
                    <b>{"Solar as backup"}</b>
                    {
                      "Stay on the grid and switch to stored solar power whenever the lights go off."
                    }
                  </div>
                  <div>
                    <b>{"Lower emissions"}</b>
                    {"Clean sunshine replaces burning petrol and diesel."}
                  </div>
                  <div>
                    <b>{"Peace and quiet"}</b>
                    {"No roaring generator and no exhaust in your compound."}
                  </div>
                  <div>
                    <b>{"Lower bills"}</b>
                    {
                      "Cool earth walls need less cooling, so the sun goes further."
                    }
                  </div>
                </div>
              </article>
              <article id="water">
                <p className="eyebrow" data-reveal="">
                  {"03 · Water"}
                </p>
                <h2 data-split="">
                  <span className="dim">{"Your own"}</span>
                  {" water."}
                </h2>
                <figure className="detail-media" data-img="" data-cursor="view">
                  <picture>
                    <source
                      srcSet="/assets/img/sahel-village.webp"
                      type="image/webp"
                    />
                    <img
                      src="/assets/img/sahel-village.jpg"
                      alt="Domed earthen structures standing in a dry valley below rocky hills"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </figure>
                <p data-reveal="">
                  <strong>{"Borehole water systems:"}</strong>
                  {
                    " We drill, equip and connect a borehole for your home or community, with storage and solar pumping, so you’re never waiting for the mains."
                  }
                </p>
                <ul className="ticks" data-stagger="">
                  <li>{"Site survey and drilling"}</li>
                  <li>{"Water storage tank and plumbing"}</li>
                  <li>{"Powered by your clean solar system"}</li>
                </ul>
              </article>
              <article id="sanitation">
                <p className="eyebrow" data-reveal="">
                  {"04 · Sanitation"}
                </p>
                <h2 data-split="">
                  <span className="dim">{"A cleaner way to"}</span>
                  {" handle waste."}
                </h2>
                <figure className="detail-media" data-img="" data-cursor="view">
                  <picture>
                    <source
                      srcSet="/assets/img/ochre-compound.webp"
                      type="image/webp"
                    />
                    <img
                      src="/assets/img/ochre-compound.jpg"
                      alt="Ochre earthen compound with crenellated parapet walls under a clear blue sky"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </figure>
                <p data-reveal="">
                  <strong>{"Biodegradable septic:"}</strong>
                  {
                    " Instead of a conventional septic tank, we install biodigester systems that break waste down naturally, with far less emptying and no bad smells."
                  }
                </p>
                <ul className="ticks" data-stagger="">
                  <li>{"Natural, bacteria-driven treatment"}</li>
                  <li>{"Protects groundwater and soil"}</li>
                  <li>{"Low maintenance for years"}</li>
                </ul>
              </article>
              <article id="design">
                <p className="eyebrow" data-reveal="">
                  {"05 · Design"}
                </p>
                <h2 data-split="">
                  <span className="dim">
                    {"Designed for the climate, the site and"}
                  </span>
                  {" the way you live."}
                </h2>
                <figure className="detail-media" data-img="" data-cursor="view">
                  <picture>
                    <source
                      srcSet="/assets/img/oculus-courtyard.webp"
                      type="image/webp"
                    />
                    <img
                      src="/assets/img/oculus-courtyard.jpg"
                      alt="Curved rammed earth courtyard walls opening to a large circular oculus above planted beds"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </figure>
                <p data-reveal="">
                  {
                    "Our designers start with how you want to live, then shape the building around sun, breeze and views. Walls are placed for shade and airflow, and every plan is engineered for rammed earth from day one. Already have an architect? We can build fully in rammed earth, or add rammed-earth façades and feature walls to a concrete frame."
                  }
                </p>
                <ul className="ticks" data-stagger="">
                  <li>{"Architecture & 3D visualisation"}</li>
                  <li>{"Structural & civil engineering"}</li>
                  <li>{"Soil testing & wall sample trials"}</li>
                  <li>{"Master planning for estates"}</li>
                  <li>{"Mechanical, electrical & plumbing"}</li>
                  <li>{"Costing & construction drawings"}</li>
                </ul>
              </article>
              <article id="decor">
                <p className="eyebrow" data-reveal="">
                  {"06 · Décor & botanicals"}
                </p>
                <h2 data-split="">
                  <span className="dim">{"Move in to a finished home,"}</span>
                  {" not a shell."}
                </h2>
                <figure className="detail-media" data-img="" data-cursor="view">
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
                <p data-reveal="">
                  <strong>{"Décor & interiors:"}</strong>
                  {
                    " Feature walls in the natural colours of local soils, signature details like clay-pot ceilings and hardwood roofs, plus fixtures, finishes and furniture. Homes in our developments come fully furnished."
                  }
                </p>
                <p data-reveal="">
                  <strong>{"Botanicals & landscape:"}</strong>
                  {
                    " Native planting, shaded courtyards, food gardens and greenhouse farms that cool the site, feed the household and finish the picture."
                  }
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="section " aria-labelledby="how-title">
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
