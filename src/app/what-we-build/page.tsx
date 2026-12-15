import { PhotoCredit } from "@/components/photo-credit";
import { PageShell } from "@/components/page-shell";
import { BuildingImage } from "@/components/building-image";
import { CallToAction } from "@/components/call-to-action";
import { buildingTypes } from "@/lib/buildings";
import { metadataFor, StructuredData } from "@/lib/page-metadata";
export const metadata = metadataFor("what-we-build");

export default function Page() {
  return (
    <PageShell active="what-we-build">
      <StructuredData page="what-we-build" />
      <main id="main">
        <section className="shell building-intro">
          <p className="eyebrow">What we build</p>
          <h1>
            One way of building.
            <br />
            <span className="dim">Many ways to live.</span>
          </h1>
          <p className="lede">
            A home, a place of work, a whole neighbourhood. Choose the space you
            have in mind and explore how we bring it together.
          </p>
        </section>
        <section className="shell building-index" aria-label="Building types">
          {buildingTypes.map((type) => (
            <article
              className="building-preview"
              key={type.slug}
              id={type.slug}
            >
              <a
                href={`/${type.slug}/`}
                className="building-preview-image"
                aria-label={`Explore ${type.title}`}
              >
                <BuildingImage image={type.image} alt={type.alt} />
              </a>
              <div className="building-preview-copy">
                <p className="eyebrow">{type.shortTitle}</p>
                <h2>
                  <a href={`/${type.slug}/`}>{type.title}</a>
                </h2>
                <p>{type.summary}</p>
                <a className="text-link" href={`/${type.slug}/`}>
                  Explore {type.title.toLowerCase()}
                </a>
              </div>
            </article>
          ))}
          <div className="photo-note" id="photo-credits">
            <p>
              Reference photographs of existing buildings, not IRES projects.
              Gando illustrates earth construction; Vauban illustrates shared
              green spaces and neighbourhood planning.
            </p>
            {buildingTypes.map((type) => (
              <p key={type.slug}>
                <PhotoCredit building={type} />
              </p>
            ))}
          </div>
        </section>
        <section className="shell material-reference" id="trad-title">
          <p className="eyebrow">Material tradition</p>
          <h2>
            Rooted in earth.
            <br />
            <span className="dim">Ready for what comes next.</span>
          </h2>
          <p>
            Our approach connects a long tradition of earth building with modern
            engineering and the systems a complete environment needs.
          </p>
          <a className="text-link" href="/why-ires/">
            Explore rammed earth
          </a>
        </section>
        <CallToAction />
      </main>
    </PageShell>
  );
}
