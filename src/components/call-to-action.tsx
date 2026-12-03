import type { CSSProperties } from "react";

export function CallToAction() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="cta-media" aria-hidden="true">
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
      </div>
      <div className="shell">
        <div>
          <p className="eyebrow" data-reveal="">
            {"Begin your home"}
          </p>
          <h2 id="cta-title" data-split="">
            <span className="dim">{"Let’s build"}</span>
            {" your home."}
          </h2>
          <p data-reveal="">
            {
              "Tell us about your land, your family and your dream. We’ll handle the rest."
            }
          </p>
        </div>
        <div className="btn-row on-dark" data-reveal="">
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
          <a
            className="btn btn-ghost"
            href="https://wa.me/233209669000"
            target="_blank"
            rel="noopener"
          >
            {"WhatsApp +233 20 966 9000"}
          </a>
        </div>
      </div>
    </section>
  );
}
