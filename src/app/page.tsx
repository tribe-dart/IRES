import { PageShell } from "@/components/page-shell";
import { ValueTicker } from "@/components/value-ticker";
import { BuildingImage } from "@/components/building-image";
import { buildingTypes } from "@/lib/buildings";
import { metadataFor, StructuredData } from "@/lib/page-metadata";
import styles from "./home.module.css";

export const metadata = metadataFor("index");

export default function Page() {
  return (
    <PageShell active="index" compact>
      <StructuredData page="index" />
      <main id="main" className={styles.home}>
        <section className={styles.intro} aria-labelledby="home-title">
          <div className={styles.copy}>
            <p className="eyebrow">Rooted in Ghana. Built for tomorrow.</p>
            <h1 id="home-title">
              <span>Earth becomes</span>
              <br />
              home.
            </h1>
            <p className={styles.lede}>
              Beautiful rammed-earth spaces. Energy, water and everything in
              between. One accountable team.
            </p>
            <div className={styles.actions}>
              <a className="btn btn-primary" href="/contact/">
                Let’s build your home
              </a>
              <a className={styles.quietLink} href="/why-ires/">
                Discover the IRES approach
              </a>
            </div>
          </div>
          <figure className={styles.atmosphere}>
            <img
              src="/assets/img/hero-earthcity.webp"
              width={1600}
              height={1000}
              alt="Layered earthen architecture catching the light beneath an open sky"
              fetchPriority="high"
            />
            <figcaption>
              <span>From the earth beneath us.</span>
              <small>Reference photography</small>
            </figcaption>
          </figure>
        </section>
        <section
          className={styles.destinations}
          aria-labelledby="build-choice-title"
        >
          <div className={styles.choiceHeading}>
            <h2 id="build-choice-title">What would you like to build?</h2>
            <a href="/what-we-build/">Explore what we build</a>
          </div>
          <div className={styles.choices}>
            {buildingTypes.map((type) => (
              <a
                className={styles.choice}
                href={`/${type.slug}/`}
                key={type.slug}
              >
                <div className={styles.choiceImage}>
                  <BuildingImage
                    image={type.image}
                    alt={type.alt}
                    thumbnail
                    eager
                  />
                </div>
                <div className={styles.choiceBody}>
                  <div>
                    <h3>{type.title}</h3>
                    <p>{type.summary}</p>
                  </div>
                  <span className={styles.explore}>Explore</span>
                </div>
              </a>
            ))}
          </div>
        </section>
        <p className={styles.imageNote}>
          Reference photographs · Not completed IRES projects.{" "}
          <a href="/what-we-build/#photo-credits">Photo credits</a>
        </p>
        <ValueTicker />
      </main>
    </PageShell>
  );
}
