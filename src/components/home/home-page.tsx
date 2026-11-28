"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { gsap } from "gsap";

const projects = [
  {
    number: "01",
    name: "Celebrations",
    type: "Hospitality · Web platform",
    url: "https://celebrations-hotel-management.vercel.app/",
    className: "project-visual--celebrations",
    monogram: "C",
    headline: "Make every stay\nfeel special.",
    detail: "A considered digital experience for modern hospitality.",
    tag: "HOSPITALITY",
  },
  {
    number: "02",
    name: "MR Mobile Wala",
    type: "Retail · Customer experience",
    url: "https://mr-mobilewala.vercel.app/",
    className: "project-visual--mobile",
    monogram: "MR",
    headline: "Technology,\nmade personal.",
    detail: "A cleaner way to discover devices and services.",
    tag: "RETAIL",
  },
  {
    number: "03",
    name: "NOOR Medicals",
    type: "Healthcare · Digital storefront",
    url: "https://noor-medicals.vercel.app/",
    className: "project-visual--medicals",
    monogram: "+",
    headline: "Care, with a\nclearer direction.",
    detail: "A digital storefront built around clarity and trust.",
    tag: "HEALTHCARE",
  },
  {
    number: "04",
    name: "Shah Portfolio",
    type: "Personal brand · Portfolio",
    url: "https://shah-portfolio-nine.vercel.app/",
    className: "project-visual--shah",
    monogram: "S.",
    headline: "A point of view,\nbrought to life.",
    detail: "A distinctive home for work, ideas and identity.",
    tag: "PORTFOLIO",
  },
];

export function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .fromTo(".home-nav", { y: -18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 })
        .fromTo(".hero-kicker", { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55 }, "-=0.25")
        .fromTo(".hero-title-line", { yPercent: 110, rotate: 2 }, { yPercent: 0, rotate: 0, duration: 0.9, stagger: 0.12 }, "-=0.2")
        .fromTo(".hero-copy, .hero-actions, .hero-note", { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.12 }, "-=0.35")
        .fromTo(".hero-art", { y: 28, scale: 0.97, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 1.05, ease: "power2.out" }, "-=0.8");

      gsap.fromTo(".work-heading", { y: 28, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.75, ease: "power3.out",
        scrollTrigger: undefined,
      });
      gsap.fromTo(".project-card", { y: 36, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.75, stagger: 0.12, ease: "power3.out",
        delay: 0.25,
      });
    });
    return () => context.revert();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="noor-home">
      <header className="home-nav">
        <div className="home-nav__inner">
          <Link href="/" className="home-brand" aria-label="NOOR Technologies home" onClick={closeMenu}>
            <Image src="/logo.png" alt="NOOR Technologies" width={1536} height={1024} priority />
          </Link>
          <nav className={`home-links ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
            <a href="#work" onClick={closeMenu}>Selected work</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>
          <a className="nav-cta" href="mailto:hello@noortechnologies.in">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            <span /><span />
          </button>
        </div>
      </header>

      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-grid">
          <div className="hero-content">
            <p className="hero-kicker"><span className="status-dot" /> INDEPENDENT DIGITAL STUDIO <span className="kicker-place">· REWA, INDIA</span></p>
            <h1 id="hero-title" className="hero-title">
              <span className="hero-title-line-wrap"><span className="hero-title-line">We make</span></span>
              <span className="hero-title-line-wrap"><span className="hero-title-line">digital feel</span></span>
              <span className="hero-title-line-wrap"><span className="hero-title-line hero-title-accent">different<span className="hero-period">.</span></span></span>
            </h1>
            <p className="hero-copy">We design and build thoughtful websites, powerful web apps and digital experiences that move businesses forward.</p>
            <div className="hero-actions">
              <a className="button-primary" href="#work">Explore our work <span aria-hidden="true">↗</span></a>
              <a className="button-text" href="mailto:hello@noortechnologies.in">Start a project <span aria-hidden="true">↗</span></a>
            </div>
            <p className="hero-note"><span>01 / 04</span> GOOD IDEAS DESERVE GREAT EXECUTION.</p>
          </div>

          <div className="hero-art" aria-label="Abstract composition representing digital design and development" role="img">
            <div className="art-orbit art-orbit--one" />
            <div className="art-orbit art-orbit--two" />
            <div className="art-panel art-panel--back">
              <div className="art-panel__top"><i /><i /><i /><span>NOOR / STUDIO</span></div>
              <div className="art-panel__lines"><b /><b /><b /></div>
              <div className="art-panel__blocks"><i /><i /><i /></div>
            </div>
            <div className="art-panel art-panel--front">
              <span className="art-index">N° 001 — DIGITAL CRAFT</span>
              <strong>Ideas into<br /><em>impact.</em></strong>
              <div className="art-panel__bottom"><span>DESIGN · DEVELOP · DELIVER</span><span>↗</span></div>
            </div>
            <div className="art-stamp"><span>BUILT WITH<br />INTENTION</span><b>✳</b></div>
            <div className="art-caption">CREATIVE THINKING<br />MEETS PRECISE BUILDING</div>
          </div>
        </div>
        <div className="hero-bottomline"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>WEB · DESIGN · TECHNOLOGY</span></div>
      </section>

      <section className="work-section" id="work" aria-labelledby="work-title">
        <div className="work-heading">
          <div>
            <p className="section-eyebrow"><span>01</span> / SELECTED WORK</p>
            <h2 id="work-title">Made to make<br /><span>an impression.</span></h2>
          </div>
          <p className="work-intro">A selection of digital experiences shaped around real businesses, real people and ambitious ideas.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <a className="project-card" href={project.url} target="_blank" rel="noreferrer" key={project.number}>
              <div className={`project-visual ${project.className}`}>
                <div className="project-browser"><span /><span /><span /><small>NOOR / PROJECT {project.number}</small></div>
                <div className="project-mock">
                  <span className="project-tag">{project.tag}</span>
                  <b className="project-monogram">{project.monogram}</b>
                  <strong>{project.headline.split("\n").map((line) => <span key={line}>{line}</span>)}</strong>
                  <p>{project.detail}</p>
                  <i className="project-mock__arrow">↗</i>
                </div>
                <span className="project-visual-index">{project.number} — 04</span>
              </div>
              <div className="project-meta">
                <div><h3>{project.name}</h3><p>{project.type}</p></div>
                <span className="project-open" aria-hidden="true">↗</span>
              </div>
            </a>
          ))}
        </div>
        <div className="work-footer"><span>CRAFTED WITH CLARITY. BUILT FOR WHAT&apos;S NEXT.</span><span>REWA, INDIA · WORKING EVERYWHERE</span></div>
      </section>
    </main>
  );
}
