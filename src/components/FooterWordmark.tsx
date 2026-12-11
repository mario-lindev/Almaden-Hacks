"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Fragment, useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const WORDS = ["Almaden", "Hacks"];

// The page's closing type moment: the serif wordmark sets itself letter by letter
// the first time the footer arrives. The letters are visible by default.
export default function FooterWordmark() {
  const ref = useRef<HTMLAnchorElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".footer-letter", {
        yPercent: 110,
        rotation: 4,
        transformOrigin: "0% 100%",
        duration: 1.1,
        ease: "expo.out",
        stagger: { each: 0.035, from: "start" },
        clearProps: "transform",
        scrollTrigger: { trigger: ref.current, start: "top 92%", once: true },
      });
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <a ref={ref} href="#top" className="footer-wordmark" aria-label="Almaden Hacks, back to top">
      {WORDS.map((word, wordIndex) => (
        <Fragment key={word}>
          {wordIndex > 0 && " "}
          <span className="footer-word" aria-hidden="true">
            {[...word].map((letter, index) => <span className="footer-letter" key={index}>{letter}</span>)}
          </span>
        </Fragment>
      ))}
    </a>
  );
}
