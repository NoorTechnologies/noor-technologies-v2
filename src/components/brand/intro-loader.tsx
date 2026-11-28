"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function IntroLoader() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("noor-intro-seen") === "1") return;
      sessionStorage.setItem("noor-intro-seen", "1");
    } catch {
      // If storage is unavailable, the intro still works for this page load.
    }

    setVisible(true);

    let pageReady = document.readyState === "complete";
    let minimumTimePassed = false;
    let finished = false;
    let exitTimer: ReturnType<typeof setTimeout> | undefined;

    const finishIfReady = () => {
      if (!pageReady || !minimumTimePassed || finished) return;

      finished = true;
      setLeaving(true);
      exitTimer = setTimeout(() => setVisible(false), 700);
    };

    const handleLoad = () => {
      pageReady = true;
      finishIfReady();
    };

    window.addEventListener("load", handleLoad, { once: true });

    const minimumTimer = setTimeout(() => {
      minimumTimePassed = true;
      finishIfReady();
    }, 1650);

    finishIfReady();

    return () => {
      window.removeEventListener("load", handleLoad);
      clearTimeout(minimumTimer);
      if (exitTimer) clearTimeout(exitTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-label="Loading NOOR Technologies"
      aria-live="polite"
      role="status"
      className={`noor-intro-loader ${leaving ? "noor-intro-loader--leaving" : ""}`}
    >
      <div className="noor-intro-loader__ambient noor-intro-loader__ambient--teal" />
      <div className="noor-intro-loader__ambient noor-intro-loader__ambient--coral" />

      <div className="noor-intro-loader__content">
        <div className="noor-intro-loader__logo-wrap">
          <Image
            src="/logo.png"
            alt="NOOR Technologies"
            width={1536}
            height={1024}
            priority
            className="noor-intro-loader__logo"
          />
        </div>

        <div className="noor-intro-loader__footer">
          <span className="noor-intro-loader__status">Preparing your experience</span>
          <span className="noor-intro-loader__line" aria-hidden="true">
            <span className="noor-intro-loader__line-fill" />
          </span>
          <span className="noor-intro-loader__location">REWA · INDIA</span>
        </div>
      </div>
    </div>
  );
}
