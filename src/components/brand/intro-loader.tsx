"use client";

import Image from "next/image";
import { gsap } from "gsap";
import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";

type Readiness = {
  logo: boolean;
  fonts: boolean;
  page: boolean;
  minimum: boolean;
  fallback: boolean;
};

const initialReadiness: Readiness = {
  logo: false,
  fonts: false,
  page: false,
  minimum: false,
  fallback: false,
};

export function IntroLoader() {
  const [readiness, setReadiness] = useState<Readiness>(initialReadiness);
  const [visible, setVisible] = useState(true);
  const [introFinished, setIntroFinished] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const isReady =
    readiness.fallback ||
    (readiness.logo && readiness.fonts && readiness.page && readiness.minimum);

  useEffect(() => {
    let active = true;
    const markReady = (key: keyof Readiness) => {
      if (active) setReadiness((current) => ({ ...current, [key]: true }));
    };
    const handlePageLoad = () => markReady("page");

    if (document.readyState === "complete") markReady("page");
    else window.addEventListener("load", handlePageLoad, { once: true });

    if (document.fonts?.ready) document.fonts.ready.then(() => markReady("fonts"));
    else markReady("fonts");

    const minimumTimer = window.setTimeout(() => markReady("minimum"), 1250);
    const fallbackTimer = window.setTimeout(() => markReady("fallback"), 4500);

    return () => {
      active = false;
      window.removeEventListener("load", handlePageLoad);
      window.clearTimeout(minimumTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const context = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) {
        gsap.set(".noor-intro-loader__accent", { scaleX: 1 });
        setIntroFinished(true);
        return;
      }

      const intro = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => setIntroFinished(true),
      });

      intro
        .fromTo(".noor-intro-loader__topline",
          { y: -18, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.65 }
        )
        .fromTo(".noor-intro-loader__logo-wrap",
          { clipPath: "inset(0 0 100% 0)", scale: 0.96, autoAlpha: 0 },
          { clipPath: "inset(0 0 0% 0)", scale: 1, autoAlpha: 1, duration: 1.05, ease: "power4.inOut" },
          "-=0.12"
        )
        .fromTo(".noor-intro-loader__statement span",
          { y: 34, autoAlpha: 0, rotateX: -18 },
          { y: 0, autoAlpha: 1, rotateX: 0, duration: 0.72, stagger: 0.13, ease: "back.out(1.35)" },
          "-=0.28"
        )
        .fromTo(".noor-intro-loader__descriptor",
          { y: 14, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.6 },
          "-=0.34"
        )
        .fromTo(".noor-intro-loader__bottom",
          { y: 18, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.65 },
          "-=0.2"
        )
        .fromTo(".noor-intro-loader__accent",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.9, ease: "power2.inOut" },
          0
        );
    }, root);

    return () => context.revert();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!isReady || !introFinished || !root) return;

    const exit = gsap.timeline({
      defaults: { ease: "power3.inOut" },
      onComplete: () => setVisible(false),
    });

    exit
      .to(".noor-intro-loader__identity", { y: -24, scale: 0.985, autoAlpha: 0, duration: 0.42 })
      .to(".noor-intro-loader__topline, .noor-intro-loader__bottom", { autoAlpha: 0, duration: 0.24 }, "<")
      .to(root, { autoAlpha: 0, duration: 0.55 }, "-=0.08");

    return () => {
      exit.kill();
    };
  }, [isReady, introFinished]);

  if (!visible) return null;

  const completedSteps = [readiness.logo, readiness.fonts, readiness.page].filter(Boolean).length;
  const progress = readiness.fallback ? 100 : Math.round((completedSteps / 3) * 100);
  const status = isReady
    ? "Ready to explore"
    : !readiness.logo
      ? "Loading the brand"
      : !readiness.fonts
        ? "Setting the type"
        : "Preparing the experience";

  return (
    <div
      ref={rootRef}
      aria-label="Loading NOOR Technologies"
      aria-live="polite"
      role="status"
      className="noor-intro-loader"
    >
      <div className="noor-intro-loader__frame">
        <header className="noor-intro-loader__topline">
          <span className="noor-intro-loader__eyebrow">Independent Digital Studio</span>
          <span className="noor-intro-loader__place">REWA <i /> INDIA</span>
        </header>

        <main className="noor-intro-loader__main">
          <div className="noor-intro-loader__identity">
            <div className="noor-intro-loader__logo-wrap">
              <Image
                src="/logo.png"
                alt="NOOR Technologies"
                width={1536}
                height={1024}
                priority
                onLoad={() => markImageReady(setReadiness)}
                onError={() => markImageReady(setReadiness)}
                className="noor-intro-loader__logo"
              />
            </div>

            <div className="noor-intro-loader__statement" aria-label="Design. Develop. Deliver.">
              <span>Design.</span>
              <span>Develop.</span>
              <span>Deliver.</span>
            </div>
            <span className="noor-intro-loader__descriptor">We turn bold ideas into meaningful digital experiences.</span>
          </div>
        </main>

        <footer className="noor-intro-loader__bottom">
          <div className="noor-intro-loader__progress-copy">
            <span>{status}</span>
            <span className="noor-intro-loader__progress-number">{String(progress).padStart(2, "0")}%</span>
          </div>
          <div
            className="noor-intro-loader__progress-track"
            role="progressbar"
            aria-label="Page readiness"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <span style={{ width: `${progress}%` }} />
          </div>
          <div className="noor-intro-loader__progress-labels" aria-hidden="true">
            <span className={readiness.logo ? "is-complete" : ""}>Brand</span>
            <span className={readiness.fonts ? "is-complete" : ""}>Typography</span>
            <span className={readiness.page ? "is-complete" : ""}>Experience</span>
          </div>
        </footer>
      </div>
      <span className="noor-intro-loader__accent" aria-hidden="true" />
    </div>
  );
}

function markImageReady(setReadiness: Dispatch<SetStateAction<Readiness>>) {
  setReadiness((current) => ({ ...current, logo: true }));
}
