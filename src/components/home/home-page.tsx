"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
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


const technologies = [
  { name: "Next.js", icon: "nextdotjs", color: "000000" },
  { name: "React", icon: "react", color: "149ECA" },
  { name: "TypeScript", icon: "typescript", color: "3178C6" },
  { name: "Tailwind CSS", icon: "tailwindcss", color: "06B6D4" },
  { name: "GSAP", icon: "greensock", color: "88CE02" },
  { name: "Three.js", icon: "threedotjs", color: "000000" },
  { name: "Figma", icon: "figma", color: "F24E1E" },
  { name: "Vercel", icon: "vercel", color: "000000" },
  { name: "GitHub", icon: "github", color: "24292F" },
];

function IntegrationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!sectionRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".noor-integrations__copy > *", {
        y: 22, opacity: 0, duration: .75, stagger: .1, ease: "power3.out",
        scrollTrigger: { trigger: ".noor-integrations", start: "top 78%", once: true },
      });
      gsap.from(".noor-integrations__item", {
        y: 16, opacity: 0, duration: .65, stagger: .07, ease: "power2.out",
        scrollTrigger: { trigger: ".noor-integrations__grid", start: "top 82%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="noor-integrations" id="stack" ref={sectionRef} aria-labelledby="noor-integrations-title">
      <div className="noor-integrations__inner">
        <div className="noor-integrations__copy">
          <span className="noor-integrations__eyebrow">OUR TOOLKIT</span>
          <h2 id="noor-integrations-title">Powered by the tools that move the web forward.</h2>
          <p>We bring the right technologies together to create fast, thoughtful and future-ready digital experiences.</p>
          <a className="noor-integrations__cta" href="#contact">Start a project <span>↗</span></a>
        </div>
        <div className="noor-integrations__grid" aria-label="Technologies we work with">
          {technologies.map((technology) => (
            <div className="noor-integrations__item" key={technology.name}>
              <img src={`https://cdn.simpleicons.org/${technology.icon}/${technology.color}`} alt="" loading="lazy" />
              <span>{technology.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.from(".about-inline__headline-line", {
        yPercent: 105,
        opacity: 0,
        duration: reduced ? 0 : 0.95,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".about-inline", start: "top 72%", once: true },
      });
      gsap.utils.toArray<HTMLElement>(".about-inline__photo").forEach((photo, index) => {
        gsap.fromTo(photo,
          { y: reduced ? 0 : 34, opacity: 0, rotate: index === 1 ? 2 : -2 },
          { y: 0, opacity: 1, rotate: index === 1 ? -2 : 0, duration: reduced ? 0 : 1, delay: reduced ? 0 : index * .1, ease: "power3.out", scrollTrigger: { trigger: ".about-inline", start: "top 68%", once: true } }
        );
        if (!reduced) {
          gsap.to(photo, { y: index === 1 ? 10 : -8, ease: "none", scrollTrigger: { trigger: ".about-inline", start: "top bottom", end: "bottom top", scrub: 1.4 } });
        }
      });
      gsap.from(".about-inline__body > *", {
        y: 24, opacity: 0, duration: reduced ? 0 : .8, stagger: .12, ease: "power2.out",
        scrollTrigger: { trigger: ".about-inline__body", start: "top 82%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="about-inline" id="about" ref={sectionRef} aria-labelledby="about-inline-title">
      <div className="about-inline__top"><span>01 / WHO WE ARE</span><span>NOOR TECHNOLOGIES · REWA, INDIA</span></div>
      <div className="about-inline__composition">
        <div className="about-inline__headline">
          <div className="about-inline__headline-line"><span>We make</span></div>
          <div className="about-inline__headline-line about-inline__headline-line--second"><span>digital <em>matter.</em></span></div>
        </div>
        <figure className="about-inline__photo about-inline__photo--main">
          <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=88" alt="A calm, light-filled creative studio" loading="lazy" />
          <figcaption>THOUGHTFUL BY DESIGN / 01</figcaption>
        </figure>
        <figure className="about-inline__photo about-inline__photo--detail">
          <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=85" alt="A carefully considered digital workspace" loading="lazy" />
          <figcaption>BUILT WITH INTENT / 02</figcaption>
        </figure>
        <span className="about-inline__side-note">DESIGN MEETS TECHNOLOGY</span>
      </div>
      <div className="about-inline__body">
        <div className="about-inline__body-label"><span>OUR POINT OF VIEW</span><span>02 — THE APPROACH</span></div>
        <h2 id="about-inline-title">Technology should feel <em>human.</em></h2>
        <div className="about-inline__description">
          <p className="about-inline__lead">We are an independent digital studio turning ambitious ideas into thoughtful digital experiences.</p>
          <p>We bring design and engineering together to build websites, web applications and digital products that feel clear, useful and memorable. From the first sketch to the final line of code, every detail has a reason to be there.</p>
          <p>Led by founder Mo Shahbaj, NOOR is built around a simple belief: good technology should help people and businesses move forward.</p>
          <Link href="#work" className="about-inline__link">Discover what we create <span>↗</span></Link>
        </div>
      </div>
      <div className="about-inline__principles">
        <div><span>01</span><strong>Clarity over complexity.</strong><small>Make every interaction feel effortless.</small></div>
        <div><span>02</span><strong>Design with purpose.</strong><small>Every decision earns its place.</small></div>
        <div><span>03</span><strong>Build for what&apos;s next.</strong><small>Flexible technology, lasting value.</small></div>
      </div>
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
      <IntegrationSection />
      <AboutSection />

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

      <section className="brand-statement reveal-on-scroll">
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
