"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { FloatingNavbar } from "@/components/navigation/floating-navbar";

const snapshots = [
  { className: "about-photo about-photo--one", src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=700&q=85", alt: "A light-filled creative workspace", label: "THE SPACE / 01" },
  { className: "about-photo about-photo--two", src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=700&q=85", alt: "A team collaborating around a table", label: "IN GOOD COMPANY / 02" },
  { className: "about-photo about-photo--three", src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&q=85", alt: "A developer workspace with a laptop", label: "IN THE DETAILS / 03" },
];

export default function AboutPage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const photoRefs = useRef<HTMLDivElement[]>([]);
  const centerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!stageRef.current) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.from(".about44-title-line", {
        yPercent: 110,
        opacity: 0,
        duration: reduceMotion ? 0 : 1.05,
        stagger: 0.14,
        ease: "power4.out",
        delay: 0.15,
      });
      gsap.from(photoRefs.current.filter(Boolean), {
        y: 34,
        opacity: 0,
        rotate: (index) => index % 2 === 0 ? -5 : 5,
        duration: reduceMotion ? 0 : 0.9,
        stagger: 0.12,
        delay: reduceMotion ? 0 : 0.55,
        ease: "power3.out",
      });
      if (!reduceMotion) {
        photoRefs.current.forEach((photo, index) => {
          if (!photo) return;
          gsap.to(photo, {
            y: index % 2 === 0 ? -12 : 13,
            rotate: index % 2 === 0 ? -2 : 2,
            duration: 3.5 + index * 0.7,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: index * 0.25,
          });
        });
      }
    }, stageRef);

    const stage = stageRef.current;
    const handlePointerMove = (event: PointerEvent) => {
      if (reduceMotion || !stage) return;
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      photoRefs.current.forEach((photo, index) => {
        if (!photo) return;
        gsap.to(photo, { x: x * (index + 1) * 10, y: y * (index + 1) * 8, duration: 0.8, ease: "power2.out", overwrite: "auto" });
      });
      if (centerRef.current) gsap.to(centerRef.current, { x: x * -8, y: y * -6, duration: 1, ease: "power2.out", overwrite: "auto" });
    };
    const handlePointerLeave = () => {
      photoRefs.current.forEach((photo) => photo && gsap.to(photo, { x: 0, duration: 0.8, ease: "power2.out" }));
      if (centerRef.current) gsap.to(centerRef.current, { x: 0, duration: 0.8, ease: "power2.out" });
    };
    stage.addEventListener("pointermove", handlePointerMove);
    stage.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      stage.removeEventListener("pointermove", handlePointerMove);
      stage.removeEventListener("pointerleave", handlePointerLeave);
      ctx.revert();
    };
  }, []);

  return (
    <>
      <FloatingNavbar />
      <main className="about44-page">
      <section className="about44-hero" aria-labelledby="about44-title">
        <div className="about44-topline">
          <span>NOOR TECHNOLOGIES</span>
          <span>INDEPENDENT DIGITAL STUDIO <i /></span>
        </div>
        <div className="about44-stage" ref={stageRef}>
          <div className="about44-title about44-title--top">
            <span className="about44-title-line">We make</span>
          </div>

          {snapshots.map((photo, index) => (
            <div
              className={photo.className}
              key={photo.className}
              ref={(node) => { if (node) photoRefs.current[index] = node; }}
            >
              <div className="about-photo__frame">
                <img src={photo.src} alt={photo.alt} />
              </div>
              <span className="about-photo__label">{photo.label}</span>
            </div>
          ))}

          <div className="about44-center-photo" ref={centerRef}>
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=90"
              alt="Creative technology team working together"
              fetchPriority="high"
            />
            <div className="about44-center-photo__caption"><span>IDEAS INTO REALITY</span><span>NOOR / 2026</span></div>
          </div>

          <div className="about44-title about44-title--bottom">
            <span className="about44-title-line">digital matter<span className="about44-period">.</span></span>
          </div>
          <span className="about44-stage-index">01 — 03 / OUR STORY</span>
        </div>
      </section>

      <section className="about44-story">
        <div className="about44-story__top">
          <p className="about44-kicker">A LITTLE ABOUT US</p>
          <p className="about44-founded">CREATIVE THINKING. THOUGHTFUL ENGINEERING.</p>
        </div>
        <div className="about44-story__grid">
          <h1>Technology should feel <em>human.</em></h1>
          <div className="about44-story__copy">
            <p className="about44-lead">We are NOOR Technologies — an independent digital studio turning ambitious ideas into thoughtful digital experiences.</p>
            <p>From the first sketch to the final line of code, we bring design and engineering together to build websites, web applications and digital products that feel clear, useful and memorable.</p>
            <p>We believe the best technology does more than work. It makes things easier, connects people and helps businesses move forward.</p>
            <Link href="/#work" className="about44-text-link">Explore our work <span>↗</span></Link>
          </div>
        </div>
      </section>

      <section className="about44-principles">
        <p className="about44-kicker">WHAT WE BELIEVE</p>
        <div className="about44-principle-row"><span>01</span><h2>Clarity over complexity.</h2><p>Make every interaction feel considered and effortless.</p></div>
        <div className="about44-principle-row"><span>02</span><h2>Design with purpose.</h2><p>Every visual decision should have a reason to exist.</p></div>
        <div className="about44-principle-row"><span>03</span><h2>Build for what&apos;s next.</h2><p>Thoughtful foundations. Flexible technology. Lasting value.</p></div>
      </section>

      <section className="about44-founder">
        <div className="about44-founder__label"><span>THE PERSON BEHIND NOOR</span><span>FOUNDER / 01</span></div>
        <div className="about44-founder__content">
          <div><p className="about44-kicker">FOUNDER</p><h2>Mo Shahbaj<span>.</span></h2></div>
          <p>Building NOOR around one simple idea: thoughtful design and good technology can help businesses do better things.</p>
        </div>
        <Link href="/#contact" className="about44-text-link">Have a project in mind? Let&apos;s talk <span>↗</span></Link>
      </section>
      </main>
    </>
  );
}
