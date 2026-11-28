"use client";

import Image from "next/image";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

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
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let active = true;

    const markReady = (key: keyof Readiness) => {
      if (active) {
        setReadiness((current) => ({ ...current, [key]: true }));
      }
    };

    const handlePageLoad = () => markReady("page");

    if (document.readyState === "complete") {
      markReady("page");
    } else {
      window.addEventListener("load", handlePageLoad, { once: true });
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => markReady("fonts"));
    } else {
      markReady("fonts");
    }

    const minimumTimer = window.setTimeout(() => markReady("minimum"), 1250);
    const fallbackTimer = window.setTimeout(() => markReady("fallback"), 4500);

    return () => {
      active = false;
      window.removeEventListener("load", handlePageLoad);
      window.clearTimeout(minimumTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  const isReady =
    readiness.fallback ||
    (readiness.logo && readiness.fonts && readiness.page && readiness.minimum);

  useEffect(() => {
    if (!isReady) return;

    setLeaving(true);
    const removeTimer = window.setTimeout(() => setVisible(false), 720);

    return () => window.clearTimeout(removeTimer);
  }, [isReady]);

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
      aria-label="Loading NOOR Technologies"
      aria-live="polite"
      role="status"
      className={`noor-intro-loader ${leaving ? "noor-intro-loader--leaving" : ""}`}
    >
      <div className="noor-intro-loader__frame">
        <header className="noor-intro-loader__topline">
          <span className="noor-intro-loader__eyebrow">Independent digital studio</span>
          <span className="noor-intro-loader__place">Rewa <i /> India</span>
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
            <span className="noor-intro-loader__descriptor">Thoughtful digital experiences, built with purpose.</span>
          </div>
        </main>

        <footer className="noor-intro-loader__bottom">
          <div className="noor-intro-loader__progress-copy">
            <span>{status}</span>
            <span className="noor-intro-loader__progress-number">{String(progress).padStart(2, "0")}</span>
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
            <span className={readiness.fonts ? "is-complete" : ""}>Type</span>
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
