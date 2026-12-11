"use client";

import { useEffect } from "react";
import { campaignLink, legacyDestination } from "@/lib/navigation";
import { trackEvent } from "@/lib/analytics";

export function PageEffects({ home }: { home: boolean }) {
  useEffect(() => {
    document.documentElement.classList.add("js");
    const redirect = () => {
      if (!home) return;
      const destination = legacyDestination(window.location.href);
      if (!destination) return;
      if (window.location.hash === "#top")
        window.history.replaceState(null, "", destination);
      else window.location.replace(destination);
    };
    redirect();
    window.addEventListener("hashchange", redirect);

    // Preserve campaign tags on navigation without sending any personal data.
    const click = (event: MouseEvent) => {
      const element =
        event.target instanceof Element
          ? event.target.closest("a, button")
          : null;
      if (!(element instanceof HTMLElement)) return;
      const href = element.getAttribute("href") || "";
      const location =
        element.dataset.location ||
        (element.closest(".site-header")
          ? "header"
          : element.closest(".site-footer")
            ? "footer"
            : element.closest(".hero")
              ? "hero"
              : "panel");
      if (/wa.me|whatsapp/.test(href))
        trackEvent("whatsapp_click", { location });
      else if (href.startsWith("tel:")) trackEvent("phone_click", { location });
      else if (
        /^\/contact\/?(?:[?#]|$)/.test(href) ||
        element.dataset.analytics === "start_build_click"
      )
        trackEvent("start_build_click", { location });
      if (
        element instanceof HTMLAnchorElement &&
        href &&
        !href.startsWith("#")
      ) {
        const target = new URL(href, window.location.href);
        if (target.origin === window.location.origin)
          element.href = campaignLink(href, window.location.href);
      }
    };
    document.addEventListener("click", click);

    const form = document.querySelector(".contact-form");
    const formObserver = form
      ? new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              trackEvent("form_open", { page: window.location.pathname });
              trackEvent("scroll_start_section");
              formObserver?.disconnect();
            }
          },
          { threshold: 0.15 },
        )
      : null;
    if (form) formObserver?.observe(form);

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const observer =
      !home && !reduce
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.classList.add("motion-enter", "is-on");
                observer?.unobserve(entry.target);
              }
            },
            { threshold: 0.08 },
          )
        : null;
    if (observer)
      document
        .querySelectorAll("[data-reveal], [data-stagger] > *, .timeline li")
        .forEach((element) => observer.observe(element));
    else
      document
        .querySelectorAll(".timeline li")
        .forEach((element) => element.classList.add("is-on"));
    return () => {
      observer?.disconnect();
      formObserver?.disconnect();
      document.removeEventListener("click", click);
      window.removeEventListener("hashchange", redirect);
    };
  }, [home]);
  return null;
}
