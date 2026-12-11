"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// The page's statement moment: each word inks in as the paragraph scrolls through the
// middle of the screen. Words are ink by default, so reduced motion and failed scripts read
// the paragraph as written.
export default function Statement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".statement-word",
        { color: "#c4c7bb" },
        {
          color: "#151b22",
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: ref.current, start: "top 78%", end: "bottom 46%", scrub: 0.6 },
        });
    });
    return () => mm.revert();
  }, { scope: ref });

  const words = text.split(" ");
  return (
    <p ref={ref} className="statement">
      {words.map((word, index) => (
        <span key={index}><span className="statement-word">{word}</span>{index < words.length - 1 ? " " : ""}</span>
      ))}
    </p>
  );
}
