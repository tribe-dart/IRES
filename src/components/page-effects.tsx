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

    let cancelled = false;
    let cleanupMotion = () => {};
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      void Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ])
        .then(([{ gsap }, { ScrollTrigger }, { default: Lenis }]) => {
          if (cancelled) return;
          gsap.registerPlugin(ScrollTrigger);
          const media = gsap.matchMedia();
          const context = gsap.context(() => {
            const heroHeadings = document.querySelectorAll(
              ".hero [data-split], .contact-hero [data-split]",
            );
            if (heroHeadings.length)
              gsap.from(heroHeadings, {
                y: 35,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
              });
            document
              .querySelectorAll<HTMLElement>(
                "[data-reveal], [data-stagger] > *, [data-img]",
              )
              .forEach((element) => {
                gsap.from(element, {
                  y: 30,
                  opacity: 0,
                  duration: 0.8,
                  ease: "power3.out",
                  scrollTrigger: {
                    trigger: element,
                    start: "top 95%",
                    once: true,
                  },
                });
              });
            document
              .querySelectorAll<HTMLElement>("[data-fill]")
              .forEach((element) => {
                gsap.to(element.querySelectorAll(".fw"), {
                  color: "var(--ink)",
                  opacity: 1,
                  stagger: 0.1,
                  scrollTrigger: {
                    trigger: element,
                    start: "top 85%",
                    end: "bottom 45%",
                    scrub: 0.6,
                  },
                });
              });
            document
              .querySelectorAll<HTMLElement>(".marquee-track")
              .forEach((track) => {
                gsap.to(track, {
                  xPercent: -50,
                  duration: 40,
                  repeat: -1,
                  ease: "none",
                });
              });
            document
              .querySelectorAll<HTMLElement>(".timeline li")
              .forEach((element) => {
                ScrollTrigger.create({
                  trigger: element,
                  start: "top 80%",
                  onEnter: () => element.classList.add("is-on"),
                  onLeaveBack: () => element.classList.remove("is-on"),
                });
              });
            if (document.querySelector(".timeline"))
              gsap.fromTo(
                ".timeline-fill",
                { scaleY: 0 },
                {
                  scaleY: 1,
                  scrollTrigger: {
                    trigger: ".timeline",
                    start: "top 70%",
                    end: "bottom 70%",
                    scrub: true,
                  },
                },
              );
            media.add("(min-width: 861px)", () => {
              document
                .querySelectorAll<HTMLElement>(".hgallery")
                .forEach((gallery) => {
                  const track =
                    gallery.querySelector<HTMLElement>(".hgallery-track");
                  if (!track) return;
                  gsap.set(gallery, { overflowX: "hidden" });
                  gsap.to(track, {
                    x: () =>
                      -Math.max(0, track.scrollWidth - window.innerWidth),
                    ease: "none",
                    scrollTrigger: {
                      trigger: gallery,
                      start: "center center",
                      end: () =>
                        `+=${Math.max(1, track.scrollWidth - window.innerWidth)}`,
                      pin: gallery.closest("section"),
                      scrub: 0.8,
                      invalidateOnRefresh: true,
                    },
                  });
                });
              document
                .querySelectorAll<HTMLElement>(".sticky-split")
                .forEach((section) => {
                  gsap.to(
                    section.querySelector(".sticky-media figure + figure"),
                    {
                      clipPath: "inset(0% 0 0 0)",
                      scrollTrigger: {
                        trigger: section,
                        start: "30% center",
                        end: "70% center",
                        scrub: 0.8,
                      },
                    },
                  );
                });
            });
          });
          const lenis = new Lenis({ duration: 1.15, anchors: { offset: -90 } });
          const tick = (time: number) => lenis.raf(time * 1000);
          const pauseForMenu = new MutationObserver(() =>
            document.body.classList.contains("menu-open")
              ? lenis.stop()
              : lenis.start(),
          );
          pauseForMenu.observe(document.body, {
            attributes: true,
            attributeFilter: ["class"],
          });
          lenis.on("scroll", ScrollTrigger.update);
          gsap.ticker.add(tick);
          const refresh = () => ScrollTrigger.refresh();
          window.addEventListener("load", refresh);
          void document.fonts.ready.then(() => {
            if (!cancelled) refresh();
          });
          cleanupMotion = () => {
            pauseForMenu.disconnect();
            gsap.ticker.remove(tick);
            lenis.destroy();
            media.revert();
            context.revert();
            window.removeEventListener("load", refresh);
          };
        })
        .catch(() => {
          /* All content stays readable if motion is unavailable. */
        });
    } else {
      document
        .querySelectorAll(".timeline li")
        .forEach((element) => element.classList.add("is-on"));
    }
    return () => {
      cancelled = true;
      cleanupMotion();
      formObserver?.disconnect();
      document.removeEventListener("click", click);
      window.removeEventListener("hashchange", redirect);
    };
  }, [home]);
  return null;
}
