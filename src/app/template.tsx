"use client";

import { gsap } from "gsap";
import { useLayoutEffect, useRef, type ReactNode } from "react";

export default function Template({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const curtain = root.querySelector<HTMLElement>(".noor-page-transition__curtain");
    const accent = root.querySelector<HTMLElement>(".noor-page-transition__accent");
    const content = root.querySelector<HTMLElement>(".noor-page-transition__content");

    if (!curtain || !accent || !content) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      gsap.set(curtain, { autoAlpha: 0 });
      gsap.set(accent, { autoAlpha: 0 });
      gsap.set(content, { clearProps: "all" });
      return;
    }

    const context = gsap.context(() => {
      gsap.set(curtain, { autoAlpha: 1, scaleY: 1, transformOrigin: "top" });
      gsap.set(accent, { autoAlpha: 1, scaleX: 0, transformOrigin: "left" });
      gsap.set(content, { autoAlpha: 0, y: 26 });

      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          gsap.set(curtain, { display: "none" });
          gsap.set(content, { clearProps: "transform,opacity,visibility" });
        },
      });

      timeline
        .to(accent, { scaleX: 1, duration: 0.48, ease: "power2.inOut" })
        .to(curtain, { scaleY: 0, duration: 0.92, ease: "power4.inOut" }, "-=0.04")
        .to(content, { autoAlpha: 1, y: 0, duration: 0.78, ease: "power3.out" }, "-=0.48")
        .to(accent, { autoAlpha: 0, duration: 0.24 }, "-=0.28");
    }, root);

    return () => {
      context.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="noor-page-transition">
      <div className="noor-page-transition__content">{children}</div>
      <div className="noor-page-transition__curtain" aria-hidden="true">
        <span className="noor-page-transition__wordmark">NOOR<span>.</span></span>
        <span className="noor-page-transition__caption">DESIGN · DEVELOP · DELIVER</span>
      </div>
      <span className="noor-page-transition__accent" aria-hidden="true" />
    </div>
  );
}
