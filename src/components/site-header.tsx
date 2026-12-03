"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { Brand } from "./brand";
import { navigation } from "@/lib/navigation";

export function SiteHeader({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 20);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (open) menu.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1081px)");
    const close = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener("change", close);
    return () => media.removeEventListener("change", close);
  }, []);

  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (!open) return;
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    }
    if (event.key !== "Tab") return;
    const links = menu.current?.querySelectorAll<HTMLAnchorElement>("a");
    if (!links?.length) return;
    const current = document.activeElement;
    if (
      event.shiftKey &&
      (current === links[0] || current === toggle.current)
    ) {
      event.preventDefault();
      (current === links[0]
        ? toggle.current
        : links[links.length - 1]
      )?.focus();
    } else if (
      !event.shiftKey &&
      (current === links[links.length - 1] || current === toggle.current)
    ) {
      event.preventDefault();
      (current === toggle.current ? links[0] : toggle.current)?.focus();
    }
  };

  return (
    <div onKeyDown={onKeyDown}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div
        className="progress"
        aria-hidden="true"
        style={{ transform: `scaleX(${progress})` }}
      />
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="shell header-inner">
          <Brand />
          <nav className="nav" aria-label="Main">
            <ul className="nav-links">
              {navigation.map((item) => (
                <li key={item.slug}>
                  <a
                    href={`/${item.slug}.html`}
                    aria-current={active === item.slug ? "page" : undefined}
                  >
                    <span data-t={item.label}>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a className="btn btn-primary btn-sm" href="/contact.html">
              Let’s build your home
            </a>
          </nav>
          <button
            ref={toggle}
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
      <div ref={menu} className="mobile-menu" id="mobile-menu" inert={!open}>
        <ul>
          {navigation.map((item) => (
            <li key={item.slug}>
              <a
                href={`/${item.slug}.html`}
                aria-current={active === item.slug ? "page" : undefined}
                onClick={close}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="btn btn-primary" href="/contact.html" onClick={close}>
          Let’s build your home
        </a>
        <p className="mono">
          Accra, Ghana ·{" "}
          <a href="https://wa.me/233209669000">+233 20 966 9000</a>
        </p>
      </div>
    </div>
  );
}
