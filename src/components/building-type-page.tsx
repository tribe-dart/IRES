import { PhotoCredit } from "./photo-credit";
import type { BuildingType } from "@/lib/buildings";
import { PageShell } from "./page-shell";
import { BuildingImage } from "./building-image";
import { CallToAction } from "./call-to-action";
import { StructuredData } from "@/lib/page-metadata";

export function BuildingTypePage({ building }: { building: BuildingType }) {
  return (
    <PageShell active="what-we-build">
      <StructuredData page={building.slug} />
      <main id="main">
        <section className="shell building-hero">
          <div>
            <a className="text-link" href="/what-we-build/">
              What we build
            </a>
            <p className="eyebrow" style={{ marginTop: 32 }}>
              {building.title}
            </p>
            <h1>{building.headline}</h1>
            <p>{building.introduction}</p>
            <div className="btn-row" style={{ marginTop: 28 }}>
              <a className="btn btn-primary" href="/contact/">
                Discuss your project
              </a>
              <a className="btn btn-ghost" href="/financing/">
                Explore financing
              </a>
            </div>
          </div>
          <figure>
            <BuildingImage image={building.image} alt={building.alt} eager />
            <figcaption className="photo-note">
              <PhotoCredit building={building} />
              <br />
              Reference building · Not an IRES project.
            </figcaption>
          </figure>
        </section>
        <section
          className="shell building-features"
          aria-label={`The IRES approach to ${building.title.toLowerCase()}`}
        >
          {building.features.map(([title, description]) => (
            <article key={title}>
              <h2>{title}</h2>
              <p>{description}</p>
            </article>
          ))}
        </section>
        <section className="shell building-context">
          <div>
            <p className="eyebrow">Built around your project</p>
            <h2>
              One team, from first idea
              <br />
              to the finishing details.
            </h2>
          </div>
          <div>
            <p>
              Tell us where you plan to build, what the space needs to do and
              where you are in the process. We’ll help you understand the next
              steps.
            </p>
            <a className="text-link" href="/how-we-create-value/">
              See how we create value
            </a>
          </div>
        </section>
        <CallToAction />
      </main>
    </PageShell>
  );
}
