"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const projects = [
  { name: "Celebrations", type: "Event & Lifestyle", number: "01", style: "celebrations", href: "https://celebrations-hotel-management.vercel.app/" },
  { name: "MR Mobile Wala", type: "Mobile Store", number: "02", style: "mobile", href: "https://mr-mobilewala.vercel.app/" },
  { name: "NOOR Medicals", type: "Healthcare", number: "03", style: "medicals", href: "https://noor-medicals.vercel.app/" },
  { name: "Shah Portfolio", type: "Portfolio", number: "04", style: "portfolio", href: "https://shah-portfolio-nine.vercel.app/" },
];

function CinematicHero() {
  return (
    <section className="cinematic-hero" aria-labelledby="cinematic-title">
      <div className="cinematic-hero__landscape" aria-hidden="true" />
      <div className="cinematic-hero__veil" aria-hidden="true" />
      <div className="cinematic-hero__content">
        <p className="cinematic-hero__eyebrow">INDEPENDENT DIGITAL EXPERIENCES STUDIO</p>
        <h1 id="cinematic-title" className="cinematic-hero__wordmark">NOOR</h1>
        <p className="cinematic-hero__tagline">DESIGN · DEVELOP · DELIVER</p>
      </div>
      <a className="cinematic-hero__scroll" href="#work" aria-label="Scroll to selected work">
        <span className="cinematic-hero__scroll-line" />
        <span>SCROLL TO EXPLORE</span>
      </a>
      <span className="cinematic-hero__location">REWA, INDIA <i /> AVAILABLE WORLDWIDE</span>
    </section>
  );
}

function ProjectPreview({ style }: { style: string }) {
  return (
    <div className={`project-preview project-preview--${style}`} aria-hidden="true">
      <div className="project-preview__window">
        <div className="project-preview__bar"><i /><i /><i /><span /></div>
        {style === "celebrations" && <div className="preview-celebrations"><small>CELEBRATIONS</small><b>Make every<br />moment matter.</b><span>EVENTS · HOSPITALITY</span><div className="preview-celebrations__photo" /></div>}
        {style === "mobile" && <div className="preview-mobile"><small>MR MOBILE WALA</small><b>Find your<br />next upgrade.</b><div className="preview-mobile__phone"><i /><strong>SMART<br />CHOICE</strong><span>Explore phones ↗</span></div></div>}
        {style === "medicals" && <div className="preview-medicals"><small>NOOR MEDICALS</small><b>Care that<br />comes closer.</b><span>YOUR HEALTH, OUR PRIORITY</span><div className="preview-medicals__tiles"><i /><i /><i /></div></div>}
        {style === "portfolio" && <div className="preview-portfolio"><small>SHAH / PORTFOLIO</small><b>Selected<br />work<span>.</span></b><div className="preview-portfolio__line" /><span>CREATIVE DEVELOPER</span></div>}
      </div>
    </div>
  );
}

export function HomePage() {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".cinematic-hero__content", { scale: 1.06, opacity: 0, duration: 1.35, ease: "power3.out", delay: 0.18 });
      gsap.from(".cinematic-hero__landscape", { scale: 1.08, opacity: 0, duration: 1.8, ease: "power2.out" });
      gsap.to(".cinematic-hero__landscape", { yPercent: 3, ease: "none", scrollTrigger: { trigger: ".cinematic-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".reveal-on-scroll").forEach((element) => {
        gsap.from(element, { y: 42, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 86%", once: true } });
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef} className="noor-home">
      <CinematicHero />

      <section className="home-work reveal-on-scroll" id="work" aria-labelledby="work-title">
        <div className="section-heading">
          <div><p className="eyebrow eyebrow--line">OUR WORK</p><h2 id="work-title">Selected Projects</h2></div>
          <a href="#contact" className="view-all">View All Projects <span>↗</span></a>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <a className="project-card" href={project.href} target="_blank" rel="noreferrer" key={project.number}>
              <ProjectPreview style={project.style} />
              <div className="project-card__meta"><div><h3>{project.name}</h3><p>{project.type}</p></div><span>↗</span></div>
            </a>
          ))}
        </div>
      </section>

      <section className="brand-statement reveal-on-scroll" id="about">
        <div className="brand-statement__inner">
          <h2>Design.<br />Develop. <span>Deliver.</span></h2>
          <div className="brand-statement__copy"><p>At NOOR, we combine creativity with cutting-edge technology to build solutions that make an impact.</p><a href="#contact">About NOOR <span>↗</span></a></div>
        </div>
        <div className="brand-statement__glow" />
      </section>

      <section className="home-contact" id="contact">
        <p className="eyebrow">HAVE A GOOD IDEA?</p>
        <h2>Let&apos;s make it<br /><span>happen.</span></h2>
        <a href="#work" className="button-primary">Explore our work <span>↗</span></a>
      </section>
    </main>
  );
}
