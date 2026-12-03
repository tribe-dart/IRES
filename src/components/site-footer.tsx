import type { CSSProperties } from "react";
import { Brand } from "./brand";
import { navigation } from "@/lib/navigation";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <Brand />
            <p
              className="display"
              style={
                {
                  marginTop: "1.6rem",
                  fontSize: "clamp(1.4rem,1.1rem + 1vw,1.9rem)",
                  color: "var(--cream)",
                } as CSSProperties
              }
            >
              <span style={{ color: "rgba(244,234,219,.45)" } as CSSProperties}>
                {"Earth becomes"}
              </span>
              {" home."}
            </p>
          </div>
          <ul className="footer-links">
            {navigation.map((item) => (
              <li key={item.slug}>
                <a href={`/${item.slug}.html`}>{item.label}</a>
              </li>
            ))}
          </ul>
          <address className="footer-contact">
            <span>{"Accra, Ghana"}</span>
            <a href="https://wa.me/233209669000">{"+233 20 966 9000"}</a>
            <a href="mailto:contact@iresglobal.com">
              {"contact@iresglobal.com"}
            </a>
          </address>
        </div>
        <p className="footer-word" aria-hidden="true">
          {"EARTH·HOME"}
        </p>
        <div className="footer-base">
          <p className="mono">
            {"Innovative Rammed Earth Solutions. Earth becomes home."}
          </p>
          <nav className="mono" aria-label="Legal">
            <a href="/privacy.html">{"Privacy"}</a>
            <a href="/cookie-policy.html">{"Cookie policy"}</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
