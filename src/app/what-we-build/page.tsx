import type { CSSProperties } from "react";
import { PageShell } from "@/components/page-shell";
import { CallToAction } from "@/components/call-to-action";
import { metadataFor, StructuredData } from "@/lib/page-metadata";

export const metadata = metadataFor("what-we-build");

export default function Page() {
  return (
    <PageShell active="what-we-build" dark={true}>
      <StructuredData page="what-we-build" />
      <main id="main">
        <section className="hero">
          <div className="hero-media" aria-hidden="true">
            <picture>
              <source
                srcSet="/assets/img/oculus-courtyard.webp"
                type="image/webp"
              />
              <img
                src="/assets/img/oculus-courtyard.jpg"
                alt=""
                fetchPriority="high"
              />
            </picture>
          </div>
          <div className="shell">
            <p className="eyebrow" data-intro="">
              {"What we build"}
            </p>
            <h1 data-split="">
              <span className="dim">
                {"One way of building, from one home to a"}
              </span>
              {" whole town."}
            </h1>
            <p className="lede" data-intro="">
              {
                "Whether for an individual family or an institutional master plan, IRES delivers end-to-end design and construction with unified accountability."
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
          aria-label="Audiences"
          style={{ paddingTop: "clamp(3rem,2rem + 3vw,5rem)" } as CSSProperties}
        >
          <div className="shell">
            <div className="grid grid-3" data-stagger="">
              <article className="card img-card">
                <div className="media" data-cursor="view">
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
                </div>
                <div className="body">
                  <span className="kicker">{"Audience"}</span>
                  <h3>{"Residential"}</h3>
                  <p>
                    {
                      "Private homes and villas, designed around you and built to last generations. Ideal for families building a home in Ghana. We build across Ghana and Africa."
                    }
                  </p>
                </div>
              </article>
              <article className="card img-card">
                <div className="media" data-cursor="view">
                  <picture>
                    <source
                      srcSet="/assets/img/african-facade.webp"
                      type="image/webp"
                    />
                    <img
                      src="/assets/img/african-facade.jpg"
                      alt="Mud brick building with a relief-patterned entrance facade and turret forms"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </div>
                <div className="body">
                  <span className="kicker">{"Audience"}</span>
                  <h3>{"Commercial & institutional"}</h3>
                  <p>
                    {
                      "Schools, apartments, hospitality, wellness retreats and offices, where cool interiors, low running costs and lasting walls pay back every year."
                    }
                  </p>
                </div>
              </article>
              <article className="card img-card">
                <div className="media" data-cursor="view">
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
                </div>
                <div className="body">
                  <span className="kicker">{"Audience"}</span>
                  <h3>{"Developments"}</h3>
                  <p>
                    {
                      "Gated communities with eco-friendly, sustainable amenities. We turn communities into thriving neighbourhoods."
                    }
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="section section-alt" aria-labelledby="trad-title">
          <div className="shell">
            <div className="section-head">
              <div>
                <p className="eyebrow" data-reveal="">
                  {"Material tradition"}
                </p>
                <h2 id="trad-title" data-split="">
                  <span className="dim">{"Earth is a building practice,"}</span>
                  {" not a trend."}
                </h2>
                <p className="lede" data-reveal="">
                  {
                    "Across the Sahel, the savannah, and the modern courtyard, earth has been built in layers from what the ground already gives. IRES works inside that tradition and brings current engineering to it."
                  }
                </p>
              </div>
            </div>
            <div className="mosaic">
              <figure className="tile tall" data-img="" data-cursor="view">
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
                <figcaption>
                  <b>{"Courtyard and oculus"}</b>
                  <span>{"Daylight treated as a structural element"}</span>
                </figcaption>
              </figure>
              <div className="stack">
                <figure className="tile " data-img="" data-cursor="view">
                  <picture>
                    <source
                      srcSet="/assets/img/african-facade.webp"
                      type="image/webp"
                    />
                    <img
                      src="/assets/img/african-facade.jpg"
                      alt="Mud brick building with a relief-patterned entrance facade and turret forms"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                  <figcaption>
                    <b>{"Relief-patterned facade"}</b>
                    <span>{"Surface depth used for shade and cooling"}</span>
                  </figcaption>
                </figure>
                <figure className="tile " data-img="" data-cursor="view">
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
                  <figcaption>
                    <b>{"Domed earth cluster"}</b>
                    <span>{"Geometry that sheds heat and rain"}</span>
                  </figcaption>
                </figure>
              </div>
              <div className="row2">
                <figure className="tile " data-img="" data-cursor="view">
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
                  <figcaption>
                    <b>{"Compound wall and parapet"}</b>
                    <span>{"Enclosure, shade, and defence in one line"}</span>
                  </figcaption>
                </figure>
                <figure className="tile " data-img="" data-cursor="view">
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
                  <figcaption>
                    <b>{"Earth-sheltered form"}</b>
                    <span>{"The ground itself used as insulation"}</span>
                  </figcaption>
                </figure>
              </div>
            </div>
            <p className="note" data-reveal="">
              {"Reference photography of earth architecture."}
            </p>
          </div>
        </section>
        <CallToAction />
      </main>
    </PageShell>
  );
}
