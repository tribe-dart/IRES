export function CallToAction() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="shell cta-layout">
        <div className="cta-copy">
          <p className="eyebrow">Your next chapter</p>
          <h2 id="cta-title">
            <span className="dim">Let’s build</span> your home.
          </h2>
          <p>
            Tell us about your land, your family and your plans. We’ll help
            connect the next steps.
          </p>
          <div className="btn-row">
            <a className="btn btn-primary" href="/contact/">
              Tell us about your project
            </a>
            <a
              className="btn btn-ghost"
              href="https://wa.me/233209669000"
              target="_blank"
              rel="noopener"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
        <figure className="cta-photo">
          <img
            src="/assets/img/arch-interior.webp"
            width={1200}
            height={800}
            alt="Soft daylight falling across a sculpted earthen interior"
            loading="lazy"
            decoding="async"
          />
          <figcaption>Material inspiration · Reference photography</figcaption>
        </figure>
      </div>
    </section>
  );
}
