"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    // The root layout stays mounted during internal navigation.
    // These timers are restarted safely by React Strict Mode in development.
    const exitTimer = window.setTimeout(() => setLeaving(true), 1550);
    const removeTimer = window.setTimeout(() => setVisible(false), 2200);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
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
