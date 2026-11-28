"use client";

import { useEffect, useRef } from "react";

const projects = [
  {
    number: "01",
    name: "Celebrations",
    type: "Hospitality · Management platform",
    url: "https://celebrations-hotel-management.vercel.app",
    tone: "project-card--coral",
    mark: "C",
  },
  {
    number: "02",
    name: "MR Mobile Wala",
    type: "Retail · Service experience",
    url: "https://mr-mobilewala.vercel.app",
    tone: "project-card--blue",
    mark: "MR",
  },
  {
    number: "03",
    name: "Noor Medicals",
    type: "Healthcare · Digital storefront",
    url: "https://noor-medicals.vercel.app",
    tone: "project-card--mint",
    mark: "N+",
  },
  {
    number: "04",
    name: "Shah Portfolio",
    type: "Personal brand · Portfolio",
    url: "https://shah-portfolio-nine.vercel.app",
    tone: "project-card--violet",
    mark: "S.",
  },
];

const services = [
  ["01", "Web experiences", "Distinctive websites that turn first impressions into lasting connections."],
  ["02", "Web applications", "Thoughtful digital products built around the way your business works."],
  ["03", "E-commerce", "Frictionless storefronts that make discovering and buying feel effortless."],
  ["04", "Digital presence", "A cohesive online identity that helps your business stand out and grow."],
];

const steps = [
  ["01", "Discover", "We get close to your business, your people and the problem worth solving."],
  ["02", "Design", "We shape a clear direction, then turn it into an experience people remember."],
  ["03", "Develop", "We engineer every interaction to feel fast, intuitive and dependable."],
  ["04", "Deploy", "We launch with care, measure what matters and keep making it better."],
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

export default function NoorExperience() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let currentX = 0;
    let currentY = 0;

    const onPointerMove = (event: PointerEvent) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const update = () => {
      currentX += (pointerX - currentX) * 0.055;
      currentY += (pointerY - currentY) * 0.055;
      element.style.setProperty("--pointer-x", currentX.toFixed(3));
      element.style.setProperty("--pointer-y", currentY.toFixed(3));
      const scrollY = window.scrollY;
      element.style.setProperty("--scroll-progress", String(Math.min(scrollY / Math.max(1, window.innerHeight), 1)));
      frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    frame = window.requestAnimationFrame(update);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <main ref={root} className="noor-site">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="NOOR Technologies home">NOOR<span>®</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#approach">Approach</a>
          <a href="#services">Services</a>
        </nav>
        <a className="header-cta" href="#contact">Let’s talk <Arrow diagonal /></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-grain" />
        <div className="hero-orbit hero-orbit--one" />
        <div className="hero-orbit hero-orbit--two" />
        <div className="hero-scene" aria-hidden="true">
          <div className="scene-glow scene-glow--back" />
          <div className="scene-ring scene-ring--outer" />
          <div className="scene-ring scene-ring--inner" />
          <div className="scene-core"><span>N</span></div>
          <div className="scene-orb scene-orb--one" />
          <div className="scene-orb scene-orb--two" />
          <div className="scene-orb scene-orb--three" />
          <div className="scene-line scene-line--one" />
          <div className="scene-line scene-line--two" />
        </div>
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="status-dot" /> Independent digital studio · Rewa, India</p>
          <h1>We make digital<br /><em>feel different.</em></h1>
          <div className="hero-bottom">
            <p>We design, build and launch digital experiences that move ambitious businesses forward.</p>
            <a className="round-link" href="#work" aria-label="Explore selected work"><Arrow /></a>
          </div>
        </div>
        <div className="hero-meta"><span>Scroll to explore</span><span>01 — 04</span></div>
        <div className="hero-side-note">DESIGN&nbsp; / &nbsp;BUILD&nbsp; / &nbsp;DEPLOY</div>
      </section>

      <section className="intro-section section-pad">
        <div className="section-kicker"><span>01</span><span>A little about us</span></div>
        <div className="intro-content">
          <p className="intro-statement">Good technology should feel <span>obvious.</span> Great design should feel <span>inevitable.</span></p>
          <div className="intro-aside">
            <p>NOOR is an independent digital studio partnering with businesses to create meaningful online experiences — from the first idea to the final interaction.</p>
            <a className="text-link" href="#approach">How we work <Arrow diagonal /></a>
          </div>
        </div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-heading">
          <div className="section-kicker"><span>02</span><span>Selected work</span></div>
          <p>Different challenges.<br />One considered approach.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <a className={`project-card ${project.tone}`} href={project.url} target="_blank" rel="noreferrer" key={project.number}>
              <div className="project-art">
                <span className="project-index">{project.number} / 04</span>
                <div className="project-art-mark">{project.mark}</div>
                <span className="project-art-caption">NOOR DIGITAL STUDIO</span>
                <span className="project-open"><Arrow diagonal /></span>
              </div>
              <div className="project-info"><div><h3>{project.name}</h3><p>{project.type}</p></div><span>{project.number}</span></div>
            </a>
          ))}
        </div>
        <div className="work-footnote"><span>Built with intent, crafted for people.</span><span>Rewa, India · Available worldwide</span></div>
      </section>

      <section className="approach-section section-pad" id="approach">
        <div className="section-kicker"><span>03</span><span>The approach</span></div>
        <div className="approach-heading"><p>From a bold idea<br />to <em>something real.</em></p><span>Clarity at every step.<br />Craft in every detail.</span></div>
        <div className="steps-list">
          {steps.map(([number, title, description]) => (
            <article className="step-row" key={number}>
              <span className="step-number">{number}</span><h3>{title}</h3><p>{description}</p><span className="step-arrow"><Arrow diagonal /></span>
            </article>
          ))}
        </div>
      </section>

      <section className="services-section section-pad" id="services">
        <div className="section-kicker"><span>04</span><span>What we do</span></div>
        <div className="services-heading"><h2>Built around<br /><em>your next move.</em></h2><p>Strategy, design and technology — brought together to make your next digital move count.</p></div>
        <div className="services-grid">
          {services.map(([number, title, description]) => (
            <article className="service-card" key={number}>
              <span>{number}</span><h3>{title}</h3><p>{description}</p><div className="service-line" />
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="contact-orbit contact-orbit--one" /><div className="contact-orbit contact-orbit--two" />
        <div className="section-kicker"><span>05</span><span>Have a good one in mind?</span></div>
        <div className="contact-content">
          <p className="eyebrow">THE NEXT CHAPTER STARTS HERE</p>
          <h2>Let’s make<br /><em>it matter.</em></h2>
          <a className="contact-link" href="mailto:technoorpvt@gmail.com">Start a conversation <Arrow diagonal /></a>
        </div>
        <footer className="site-footer">
          <a className="wordmark" href="#top">NOOR<span>®</span></a>
          <p>Independent by nature. Digital by design.<br />Rewa, Madhya Pradesh, India.</p>
          <div><a href="mailto:technoorpvt@gmail.com">Email</a><a href="#work">Selected work</a><span>© {new Date().getFullYear()} NOOR Technologies</span></div>
        </footer>
      </section>
    </main>
  );
}
