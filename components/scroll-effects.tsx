"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

/**
 * Page-wide scroll choreography. Runs after hydration so the static HTML stays
 * fully visible for crawlers, no-JS visitors, and reduced-motion users.
 */
export function ScrollEffects() {
  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      // The WORK bars rise out of the baseline as the chart scrolls into view.
      const bars = gsap.utils.toArray<HTMLElement>(".bar");
      if (bars.length) {
        const rise = gsap.timeline({
          scrollTrigger: { trigger: ".bars-chart", start: "top 92%", end: "bottom 72%", scrub: 0.8 },
        });
        bars.forEach((bar, index) => {
          rise.fromTo(bar, { yPercent: 100 }, { yPercent: 0, ease: "power2.out", duration: 1 }, index * 0.2);
        });
      }

      // The giant EXPERIENCE word slides sideways with the page.
      const track = document.querySelector<HTMLElement>(".marquee-word-track");
      if (track) {
        gsap.fromTo(
          track,
          { xPercent: 0 },
          {
            xPercent: -25,
            ease: "none",
            scrollTrigger: { trigger: ".marquee-word", start: "top bottom", end: "bottom top", scrub: 0.5 },
          },
        );
      }

      // CLASS OF 2027 stands up off the floor while the grid rolls forward.
      if (document.querySelector(".horizon")) {
        const horizon = gsap.timeline({
          scrollTrigger: { trigger: ".horizon", start: "top 90%", end: "bottom 45%", scrub: 0.6 },
        });
        horizon
          .fromTo(".horizon-type", { "--tilt": "62deg" }, { "--tilt": "0deg", ease: "none" }, 0)
          .fromTo(
            ".horizon-floor",
            { backgroundPosition: "50% 0px" },
            { backgroundPosition: "50% 352px", ease: "none" },
            0,
          );
      }

      // Count numeric case-study metrics up from zero when they enter view.
      gsap.utils.toArray<HTMLElement>(".metric strong").forEach((element) => {
        const match = element.textContent?.match(/^([\d,]+)(.*)$/);
        if (!match) return;
        const target = Number(match[1].replace(/,/g, ""));
        const suffix = match[2] ?? "";
        const counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
          onUpdate: () => {
            element.textContent = Math.round(counter.value).toLocaleString("en-US") + suffix;
          },
        });
      });

      // Rows and plates rise in, in small batches.
      const reveals = gsap.utils.toArray<HTMLElement>(".reveal");
      if (reveals.length) {
        gsap.set(reveals, { autoAlpha: 0, y: 24 });
        ScrollTrigger.batch(reveals, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" }),
        });
      }
    });

    // Display type is refit once fonts arrive, which moves every trigger below it.
    document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => {});

    return () => media.revert();
  });

  return null;
}
