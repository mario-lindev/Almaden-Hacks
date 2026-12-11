"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

// The hero's one load entrance: the valley comes into focus like morning haze
// clearing, the title rises out of its line masks, then the copy and actions settle.
export default function HeroMotion() {
  useGSAP(() => {
    const root = document.documentElement;
    const hero = document.querySelector<HTMLElement>(".hero");
    if (!hero) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!root.classList.contains("motion-pending")) return;

      const visual = hero.querySelector(".hero-visual");
      const lines = hero.querySelectorAll(".hero-line > span");
      const description = hero.querySelector(".hero-description");
      const actions = hero.querySelector(".hero-actions");
      const facts = document.querySelector(".facts");

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(visual, { scale: 1.05, filter: "blur(8px)" }, { scale: 1, filter: "blur(0px)", duration: 1.5, clearProps: "transform,filter" }, 0)
        .from(lines, { yPercent: 105, duration: 1.05, stagger: 0.09, clearProps: "transform" }, 0.12)
        .from(description, { y: 14, opacity: 0, filter: "blur(4px)", duration: 0.8, clearProps: "transform,filter" }, 0.42)
        .from(actions ? actions.children : [], { y: 12, opacity: 0, duration: 0.7, stagger: 0.07, clearProps: "transform" }, 0.52)
        .from(facts, { y: 24, opacity: 0, duration: 0.9, clearProps: "transform" }, 0.62);

      // Inline start states now own the frame, so the CSS pre-hide and its fallback can go.
      root.classList.remove("motion-pending");
    });
    return () => {
      mm.revert();
      root.classList.remove("motion-pending");
    };
  });

  return null;
}
