import type { CSSProperties } from "react";
import { PageShell } from "@/components/page-shell";
import { CallToAction } from "@/components/call-to-action";
import { metadataFor, StructuredData } from "@/lib/page-metadata";

export const metadata = metadataFor("index");

export default function Page() {
  return (
    <PageShell active="index" dark={true}>
      <StructuredData page="index" />
      <main id="main">
        <section className="hero hero-home">
          <div className="hero-media" aria-hidden="true">
            <picture>
              <source
                srcSet="/assets/img/hero-earthcity.webp"
                type="image/webp"
              />
              <img
                src="/assets/img/hero-earthcity.jpg"
                alt="Atmospheric view of an earth-built environment"
                fetchPriority="high"
              />
            </picture>
          </div>
          <div className="shell">
            <p className="eyebrow" data-intro="">
              {"IRES · Residential · Commercial · Developments"}
            </p>
            <h1 data-split="">
              <span className="dim">{"Earth becomes"}</span>
              {" home."}
            </h1>
            <div className="hero-row">
              <div>
                <p className="lede" data-intro="">
                  <strong>
                    {
                      "We build complete environments from the earth beneath them."
                    }
                  </strong>
                  {
                    " Imagine a home that stays cool without blasting the AC, keeps its lights on through every outage, draws its own water, and grows more beautiful every year. That’s an IRES home: built from rammed earth, local soil compacted layer by layer into solid, beautiful walls."
                  }
                </p>
                <ul className="checks" data-intro="">
                  <li>{"Engineered"}</li>
                  <li>{"Eco-friendly"}</li>
                  <li>{"Complete"}</li>
                </ul>
                <div className="btn-row on-dark" data-intro="">
                  <a className="btn btn-primary" href="/contact.html">
                    {"Let’s build your home "}
                    <span className="arr">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M1 7h12M8 2l5 5-5 5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                        ></path>
                      </svg>
                    </span>
                  </a>
                  <a className="btn btn-ghost" href="/what-we-build.html">
                    {"See what we build"}
                  </a>
                </div>
              </div>
              <div className="hero-cards">
                <p className="eyebrow" data-intro="">
                  {"What we build"}
                </p>
                <a
                  className="glass-card"
                  href="/what-we-build.html"
                  data-intro=""
                >
                  <div>
                    <span className="num">{"01 / 03"}</span>
                    <h3>{"Residential"}</h3>
                    <span className="open">{"Open →"}</span>
                  </div>
                  <span className="thumb">
                    <picture>
                      <source
                        srcSet="/assets/img/oculus-courtyard.webp"
                        type="image/webp"
                      />
                      <img
                        src="/assets/img/oculus-courtyard.jpg"
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </span>
                </a>
                <a
                  className="glass-card"
                  href="/what-we-build.html"
                  data-intro=""
                >
                  <div>
                    <span className="num">{"02 / 03"}</span>
                    <h3>{"Commercial & institutional"}</h3>
                    <span className="open">{"Open →"}</span>
                  </div>
                  <span className="thumb">
                    <picture>
                      <source
                        srcSet="/assets/img/african-facade.webp"
                        type="image/webp"
                      />
                      <img
                        src="/assets/img/african-facade.jpg"
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </span>
                </a>
                <a
                  className="glass-card"
                  href="/what-we-build.html"
                  data-intro=""
                >
                  <div>
                    <span className="num">{"03 / 03"}</span>
                    <h3>{"Developments"}</h3>
                    <span className="open">{"Open →"}</span>
                  </div>
                  <span className="thumb">
                    <picture>
                      <source
                        srcSet="/assets/img/sahel-village.webp"
                        type="image/webp"
                      />
                      <img
                        src="/assets/img/sahel-village.jpg"
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
        <div
          className="hero-foot dark"
          style={{ background: "var(--earth-900)" } as CSSProperties}
        >
          <div className="shell">
            <p className="mono">
              {"Accra, Ghana · "}
              <a className="mono" href="https://wa.me/233209669000">
                {"+233 20 966 9000"}
              </a>
              {" · "}
              <a
                className="mono accent"
                href="https://wa.me/233209669000"
                target="_blank"
                rel="noopener"
              >
                {"WhatsApp ↗"}
              </a>
            </p>
            <span className="mono scroll-cue">
              <i></i>
              {"Scroll to explore"}
            </span>
            <a className="mono" href="/contact.html">
              {"Start your enquiry ↗"}
            </a>
          </div>
        </div>
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            <div className="marquee-group">
              <span>{"Engineered"}</span>
              <img src="/assets/logo/ires-icon.svg" alt="" />
              <span className="o">{"Eco-friendly"}</span>
              <img src="/assets/logo/ires-icon.svg" alt="" />
              <span>{"Complete"}</span>
              <img src="/assets/logo/ires-icon.svg" alt="" />
              <span className="o">{"Solar powered"}</span>
              <img src="/assets/logo/ires-icon.svg" alt="" />
              <span>{"Borehole water"}</span>
              <img src="/assets/logo/ires-icon.svg" alt="" />
              <span className="o">{"Biodigester sanitation"}</span>
              <img src="/assets/logo/ires-icon.svg" alt="" />
              <span>{"Built to last generations"}</span>
              <img src="/assets/logo/ires-icon.svg" alt="" />
            </div>
            <div className="marquee-group">
              <span>{"Engineered"}</span>
              <img src="/assets/logo/ires-icon.svg" alt="" />
              <span className="o">{"Eco-friendly"}</span>
              <img src="/assets/logo/ires-icon.svg" alt="" />
              <span>{"Complete"}</span>
              <img src="/assets/logo/ires-icon.svg" alt="" />
              <span className="o">{"Solar powered"}</span>
              <img src="/assets/logo/ires-icon.svg" alt="" />
              <span>{"Borehole water"}</span>
              <img src="/assets/logo/ires-icon.svg" alt="" />
              <span className="o">{"Biodigester sanitation"}</span>
              <img src="/assets/logo/ires-icon.svg" alt="" />
              <span>{"Built to last generations"}</span>
              <img src="/assets/logo/ires-icon.svg" alt="" />
            </div>
          </div>
        </div>
        <section className="section" aria-labelledby="deeper-title">
          <div className="shell">
            <div className="statement-wrap">
              <div>
                <p className="eyebrow" data-reveal="">
                  {"One partner. One home."}
                </p>
                <h2 id="deeper-title" className="statement" data-fill="">
                  <span className="fw">{"IRES"}</span>{" "}
                  <span className="fw">{"takes"}</span>{" "}
                  <span className="fw">{"it"}</span>{" "}
                  <span className="fw">{"deeper,"}</span>{" "}
                  <span className="fw">{"and"}</span>{" "}
                  <span className="fw">{"a"}</span>{" "}
                  <span className="fw">{"step"}</span>{" "}
                  <span className="fw">{"further."}</span>
                </h2>
              </div>
              <div className="grid" data-stagger="">
                <article className="card">
                  <span className="icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <path d="M3 7h18M3 12h18M3 17h18"></path>
                    </svg>
                  </span>
                  <span className="tag">{"Engineered"}</span>
                  <h3>{"Tested Soil Mixes"}</h3>
                  <p>
                    {"Tested soil mixes and structural design, built to last."}
                  </p>
                </article>
                <article className="card">
                  <span className="icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <circle cx="12" cy="12" r="4"></circle>
                      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"></path>
                    </svg>
                  </span>
                  <span className="tag">{"Eco-friendly"}</span>
                  <h3>{"Local Earth & Solar"}</h3>
                  <p>
                    {"Local earth, solar power and biodigester sanitation."}
                  </p>
                </article>
                <article className="card">
                  <span className="icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <path d="M4 12.5 9.5 18 20 6"></path>
                    </svg>
                  </span>
                  <span className="tag">{"Complete"}</span>
                  <h3>{"All In One"}</h3>
                  <p>{"Energy, water, design, décor and finance in one."}</p>
                </article>
              </div>
            </div>
            <figure className="statement-media" data-img="" data-cursor="view">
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
              <figcaption>
                {"Rammed earth · local soil, layer by layer"}
              </figcaption>
            </figure>
            <div
              className="stats"
              data-stagger=""
              style={
                { marginTop: "clamp(3rem,2rem + 3vw,5rem)" } as CSSProperties
              }
            >
              <div className="stat">
                <b>
                  <span data-count="4000">{"4,000"}</span>
                  <sup>{"+"}</sup>
                </b>
                <span>{"Years of building with earth"}</span>
              </div>
              <div className="stat">
                <b>
                  <span data-count="15">{"15"}</span>
                </b>
                <span>{"Years of developer finance"}</span>
              </div>
              <div className="stat">
                <b>
                  <span data-count="8">{"8"}</span>
                </b>
                <span>{"Services, one team"}</span>
              </div>
              <div className="stat">
                <b>
                  <span data-count="1">{"1"}</span>
                </b>
                <span>{"Contract, one point of contact"}</span>
              </div>
            </div>
          </div>
        </section>
        <section className="section section-alt" aria-labelledby="why-title">
          <div className="shell">
            <div className="section-head">
              <div>
                <p className="eyebrow" data-reveal="">
                  {"Why rammed earth"}
                </p>
                <h2 id="why-title" data-split="">
                  <span className="dim">{"Cooler, stronger,"}</span>
                  {" kinder to the planet."}
                </h2>
              </div>
              <a className="text-link" href="/why-ires.html" data-reveal="">
                {"Why IRES? "}
                <span className="arr">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M1 7h12M8 2l5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    ></path>
                  </svg>
                </span>
              </a>
            </div>
            <div className="sticky-split">
              <div className="sticky-media" data-cursor="view">
                <figure>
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
                <figure>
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
                <span className="badge">
                  {"Natural earth strata are the finish"}
                </span>
              </div>
              <ul className="benefits" data-stagger="">
                <li>
                  <span className="num">{"01"}</span>
                  <div>
                    <h3>{"Naturally cool"}</h3>
                    <p>
                      {
                        "Thick earth walls absorb the day’s heat and release it slowly, so rooms stay comfortable with less air-conditioning."
                      }
                    </p>
                  </div>
                </li>
                <li>
                  <span className="num">{"02"}</span>
                  <div>
                    <h3>{"Low carbon"}</h3>
                    <p>
                      {
                        "Built mostly from soil on or near the site. Nothing is fired, and only a small amount of cement is used to stabilise the mix."
                      }
                    </p>
                  </div>
                </li>
                <li>
                  <span className="num">{"03"}</span>
                  <div>
                    <h3>{"Built for generations"}</h3>
                    <p>
                      {
                        "Dense, solid walls that grow more beautiful with age. Some earth buildings have stood for centuries."
                      }
                    </p>
                  </div>
                </li>
                <li>
                  <span className="num">{"04"}</span>
                  <div>
                    <h3>{"Fire & pest resistant"}</h3>
                    <p>
                      {
                        "Earth doesn’t burn, and solid walls give termites and pests nothing to eat."
                      }
                    </p>
                  </div>
                </li>
                <li>
                  <span className="num">{"05"}</span>
                  <div>
                    <h3>{"Mould resistant & healthy"}</h3>
                    <p>
                      {
                        "Breathable earth walls balance indoor humidity, so damp and mould struggle to take hold. Their mass also blocks outside noise."
                      }
                    </p>
                  </div>
                </li>
                <li>
                  <span className="num">{"06"}</span>
                  <div>
                    <h3>{"Low maintenance"}</h3>
                    <p>
                      {
                        "Unlike concrete and block, there’s no endless cycle of patching cracks, re-plastering and repainting. The natural earth strata are the finish."
                      }
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <div
          className="strata"
          style={{ background: "var(--crust-2)" } as CSSProperties}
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
              fill="#21160e"
            ></path>
          </svg>
        </div>
        <section
          className="section dark"
          aria-labelledby="value-title"
          style={{ paddingTop: "clamp(3rem,2rem + 3vw,5rem)" } as CSSProperties}
        >
          <div className="shell">
            <div className="section-head">
              <div>
                <p className="eyebrow" data-reveal="">
                  {"How we create value"}
                </p>
                <h2 id="value-title" data-split="">
                  <span className="dim">
                    {"More than walls. Everything a home needs to"}
                  </span>
                  {" live well."}
                </h2>
                <p className="lede" data-reveal="">
                  {
                    "Choose a single service or the full package. Either way, it’s one team, one contract and one point of contact."
                  }
                </p>
              </div>
              <a
                className="text-link"
                href="/how-we-create-value.html"
                data-reveal=""
              >
                {"All services "}
                <span className="arr">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M1 7h12M8 2l5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    ></path>
                  </svg>
                </span>
              </a>
            </div>
            <ul className="svc-list" data-stagger="">
              <li>
                <a href="/how-we-create-value.html">
                  <span className="thumb">
                    <picture>
                      <source
                        srcSet="/assets/img/earthen-arch.webp"
                        type="image/webp"
                      />
                      <img
                        src="/assets/img/earthen-arch.jpg"
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </span>
                  <span className="n">{"01"}</span>
                  <h3>{"Construction"}</h3>
                  <p>
                    {
                      "Stabilised rammed-earth walls, structure and roofing, tested and engineered."
                    }
                  </p>
                  <span className="go">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 7h12M8 2l5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      ></path>
                    </svg>
                  </span>
                </a>
              </li>
              <li>
                <a href="/how-we-create-value.html#energy">
                  <span className="thumb">
                    <picture>
                      <source
                        srcSet="/assets/img/earth-glowing-dusk.webp"
                        type="image/webp"
                      />
                      <img
                        src="/assets/img/earth-glowing-dusk.jpg"
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </span>
                  <span className="n">{"02"}</span>
                  <h3>{"Energy"}</h3>
                  <p>
                    {
                      "Solar as primary power or backup. No dumsor, no generator fumes."
                    }
                  </p>
                  <span className="go">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 7h12M8 2l5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      ></path>
                    </svg>
                  </span>
                </a>
              </li>
              <li>
                <a href="/how-we-create-value.html#water">
                  <span className="thumb">
                    <picture>
                      <source
                        srcSet="/assets/img/sahel-village.webp"
                        type="image/webp"
                      />
                      <img
                        src="/assets/img/sahel-village.jpg"
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </span>
                  <span className="n">{"03"}</span>
                  <h3>{"Water"}</h3>
                  <p>
                    {
                      "Borehole drilling, storage and pumping for steady supply."
                    }
                  </p>
                  <span className="go">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 7h12M8 2l5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      ></path>
                    </svg>
                  </span>
                </a>
              </li>
              <li>
                <a href="/how-we-create-value.html#sanitation">
                  <span className="thumb">
                    <picture>
                      <source
                        srcSet="/assets/img/ochre-compound.webp"
                        type="image/webp"
                      />
                      <img
                        src="/assets/img/ochre-compound.jpg"
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </span>
                  <span className="n">{"04"}</span>
                  <h3>{"Sanitation"}</h3>
                  <p>{"Biodegradable biodigester septic systems."}</p>
                  <span className="go">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 7h12M8 2l5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      ></path>
                    </svg>
                  </span>
                </a>
              </li>
              <li>
                <a href="/how-we-create-value.html#design">
                  <span className="thumb">
                    <picture>
                      <source
                        srcSet="/assets/img/oculus-courtyard.webp"
                        type="image/webp"
                      />
                      <img
                        src="/assets/img/oculus-courtyard.jpg"
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </span>
                  <span className="n">{"05"}</span>
                  <h3>{"Design"}</h3>
                  <p>{"Architecture, engineering and master planning."}</p>
                  <span className="go">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 7h12M8 2l5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      ></path>
                    </svg>
                  </span>
                </a>
              </li>
              <li>
                <a href="/how-we-create-value.html#decor">
                  <span className="thumb">
                    <picture>
                      <source
                        srcSet="/assets/img/arch-interior.webp"
                        type="image/webp"
                      />
                      <img
                        src="/assets/img/arch-interior.jpg"
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </span>
                  <span className="n">{"06"}</span>
                  <h3>{"Décor & botanicals"}</h3>
                  <p>{"Interiors, finishes, furnishing and landscaping."}</p>
                  <span className="go">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 7h12M8 2l5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      ></path>
                    </svg>
                  </span>
                </a>
              </li>
              <li>
                <a href="/financing.html">
                  <span className="thumb">
                    <picture>
                      <source
                        srcSet="/assets/img/african-facade.webp"
                        type="image/webp"
                      />
                      <img
                        src="/assets/img/african-facade.jpg"
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </span>
                  <span className="n">{"07"}</span>
                  <h3>{"Financing"}</h3>
                  <p>
                    {
                      "Developer finance, interest-free payment plans, milestone billing, and mortgages with banking partners."
                    }
                  </p>
                  <span className="go">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 7h12M8 2l5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      ></path>
                    </svg>
                  </span>
                </a>
              </li>
              <li>
                <a href="/what-we-build.html">
                  <span className="thumb">
                    <picture>
                      <source
                        srcSet="/assets/img/hero-earthcity.webp"
                        type="image/webp"
                      />
                      <img
                        src="/assets/img/hero-earthcity.jpg"
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </span>
                  <span className="n">{"08"}</span>
                  <h3>{"Developments"}</h3>
                  <p>
                    {"Eco-friendly, sustainable communities ready for move-in."}
                  </p>
                  <span className="go">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 7h12M8 2l5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      ></path>
                    </svg>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </section>
        <section
          className="dark"
          aria-labelledby="build-title"
          style={
            {
              padding:
                "clamp(2rem,1rem + 3vw,4rem) 0 clamp(5rem,3rem + 5vw,8rem)",
            } as CSSProperties
          }
        >
          <div
            className="hgallery"
            tabIndex={0}
            aria-label="Building types and reference photography"
          >
            <div className="hgallery-track">
              <div className="hpanel intro">
                <p className="eyebrow">{"What we build"}</p>
                <h2
                  id="build-title"
                  data-split=""
                  style={
                    {
                      fontSize: "clamp(1.9rem,1rem + 2.6vw,3rem)",
                    } as CSSProperties
                  }
                >
                  <span className="dim">
                    {"One way of building, from one home to a"}
                  </span>
                  {" whole town."}
                </h2>
                <p style={{ margin: "1.4rem 0 1.6rem" } as CSSProperties}>
                  {
                    "Whether for an individual family or an institutional master plan, IRES delivers end-to-end design and construction with unified accountability."
                  }
                </p>
                <a className="text-link" href="/what-we-build.html">
                  {"What we build "}
                  <span className="arr">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 7h12M8 2l5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      ></path>
                    </svg>
                  </span>
                </a>
              </div>
              <article className="hpanel" data-cursor="view">
                <picture>
                  <source
                    srcSet="/assets/img/oculus-courtyard.webp"
                    type="image/webp"
                  />
                  <img
                    src="/assets/img/oculus-courtyard.jpg"
                    alt="Curved rammed earth courtyard walls opening to a large circular oculus above planted beds"
                    decoding="async"
                  />
                </picture>
                <div className="cap">
                  <span className="mono">{"Audience · 01"}</span>
                  <h3>{"Residential"}</h3>
                  <p>
                    {
                      "Private homes and villas, designed around you and built to last generations. Ideal for families building a home in Ghana. We build across Ghana and Africa."
                    }
                  </p>
                </div>
              </article>
              <article className="hpanel" data-cursor="view">
                <picture>
                  <source
                    srcSet="/assets/img/african-facade.webp"
                    type="image/webp"
                  />
                  <img
                    src="/assets/img/african-facade.jpg"
                    alt="Mud brick building with a relief-patterned entrance facade and turret forms"
                    decoding="async"
                  />
                </picture>
                <div className="cap">
                  <span className="mono">{"Audience · 02"}</span>
                  <h3>{"Commercial & institutional"}</h3>
                  <p>
                    {
                      "Schools, apartments, hospitality, wellness retreats and offices, where cool interiors, low running costs and lasting walls pay back every year."
                    }
                  </p>
                </div>
              </article>
              <article className="hpanel" data-cursor="view">
                <picture>
                  <source
                    srcSet="/assets/img/sahel-village.webp"
                    type="image/webp"
                  />
                  <img
                    src="/assets/img/sahel-village.jpg"
                    alt="Domed earthen structures standing in a dry valley below rocky hills"
                    decoding="async"
                  />
                </picture>
                <div className="cap">
                  <span className="mono">{"Audience · 03"}</span>
                  <h3>{"Developments"}</h3>
                  <p>
                    {
                      "Gated communities with eco-friendly, sustainable amenities. We turn communities into thriving neighbourhoods."
                    }
                  </p>
                </div>
              </article>
              <article className="hpanel wide" data-cursor="view">
                <picture>
                  <source
                    srcSet="/assets/img/ochre-compound.webp"
                    type="image/webp"
                  />
                  <img
                    src="/assets/img/ochre-compound.jpg"
                    alt="Ochre earthen compound with crenellated parapet walls under a clear blue sky"
                    decoding="async"
                  />
                </picture>
                <div className="cap">
                  <span className="mono">{"Material tradition"}</span>
                  <h3>{"Compound wall and parapet"}</h3>
                  <p>{"Enclosure, shade, and defence in one line"}</p>
                </div>
              </article>
              <article className="hpanel" data-cursor="view">
                <picture>
                  <source
                    srcSet="/assets/img/earth-glowing-dusk.webp"
                    type="image/webp"
                  />
                  <img
                    src="/assets/img/earth-glowing-dusk.jpg"
                    alt="Earth-sheltered building glowing with warm light against a blue dusk hillside"
                    decoding="async"
                  />
                </picture>
                <div className="cap">
                  <span className="mono">{"Material tradition"}</span>
                  <h3>{"Earth-sheltered form"}</h3>
                  <p>{"The ground itself used as insulation"}</p>
                </div>
              </article>
            </div>
          </div>
          <div className="hgallery-bar">
            <i></i>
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
          aria-labelledby="fin-title"
          style={{ paddingTop: "clamp(3rem,2rem + 3vw,5rem)" } as CSSProperties}
        >
          <div className="shell">
            <div className="section-head">
              <div>
                <p className="eyebrow" data-reveal="">
                  {"Financing"}
                </p>
                <h2 id="fin-title" data-split="">
                  <span className="dim">{"Four ways to own your"}</span>
                  {" piece of earth."}
                </h2>
                <p className="lede" data-reveal="">
                  {
                    "We work with you to make funding straightforward, transparent and structured around real project milestones."
                  }
                </p>
              </div>
              <a className="text-link" href="/financing.html" data-reveal="">
                {"Financing "}
                <span className="arr">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M1 7h12M8 2l5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    ></path>
                  </svg>
                </span>
              </a>
            </div>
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
        <section className="section section-light" aria-labelledby="who-title">
          <div className="shell split">
            <figure
              className="split-media"
              data-img=""
              data-cursor="view"
              style={{ margin: "0" } as CSSProperties}
            >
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
              <span className="stamp" aria-hidden="true">
                <svg viewBox="0 0 120 120">
                  <defs>
                    <path
                      id="c"
                      d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
                    ></path>
                  </defs>
                  <text>
                    <textPath href="#c">
                      {"Innovative · Rammed · Earth · Solutions ·"}
                    </textPath>
                  </text>
                </svg>
                <img src="/assets/logo/ires-icon.svg" alt="" />
              </span>
            </figure>
            <div>
              <p className="eyebrow" data-reveal="">
                {"Who we are"}
              </p>
              <h2 id="who-title" data-split="">
                <span className="dim">{"Ancient earth,"}</span>
                {" engineered for the future."}
              </h2>
              <p
                className="big"
                data-reveal=""
                style={
                  { marginTop: "1.6rem", color: "var(--ink)" } as CSSProperties
                }
              >
                {
                  "Traditional earth building, brought up to date with modern engineering, testing and design."
                }
              </p>
              <p
                data-reveal=""
                style={{ color: "var(--muted)" } as CSSProperties}
              >
                {
                  "And we don’t stop at the walls. Solar power, borehole water, biodigester sanitation, architecture, interiors, landscaping and flexible finance all come from one accountable team. Homes, schools, apartments and whole communities, complete from day one."
                }
              </p>
              <p
                data-reveal=""
                style={{ marginTop: "1.6rem" } as CSSProperties}
              >
                <a className="text-link" href="/about.html">
                  {"About IRES "}
                  <span className="arr">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 7h12M8 2l5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      ></path>
                    </svg>
                  </span>
                </a>
              </p>
            </div>
          </div>
        </section>
        <CallToAction />
      </main>
    </PageShell>
  );
}
