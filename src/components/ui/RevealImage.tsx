"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function RevealImage({ children, className, drift = false }: {
  children: ReactNode;
  className?: string;
  drift?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const element = ref.current;
    if (!element) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      if (element.getBoundingClientRect().top >= window.innerHeight) {
        gsap.from(element, {
          clipPath: "inset(0% 0% 6% 0%)",
          opacity: 0.72,
          duration: 1.05,
          ease: "power2.out",
          clearProps: "clipPath,opacity",
          scrollTrigger: { trigger: element, start: "top 95%", once: true },
        });
      }

      const image = drift ? element.querySelector("img") : null;
      if (image) {
        gsap.fromTo(image, { scale: 1.05, yPercent: -1.4 }, {
          scale: 1.05,
          yPercent: 1.4,
          ease: "none",
          scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: 0.8 },
        });
      }
    });
    return () => motion.revert();
  }, { scope: ref, dependencies: [drift] });

  return <div className={className} ref={ref}>{children}</div>;
}
