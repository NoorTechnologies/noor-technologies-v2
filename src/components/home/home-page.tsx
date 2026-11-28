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

function HeroSculpture() {
  return (
    <div className="home-sculpture" aria-hidden="true">
      <svg viewBox="0 0 760 650" role="presentation" className="home-sculpture__svg">
        <defs>
          <linearGradient id="glassA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#eaffff" stopOpacity=".96" />
            <stop offset=".22" stopColor="#00b9b2" stopOpacity=".84" />
            <stop offset=".48" stopColor="#ffffff" stopOpacity=".52" />
            <stop offset=".72" stopColor="#0a9f9b" stopOpacity=".8" />
            <stop offset="1" stopColor="#e7ffff" stopOpacity=".92" />
          </linearGradient>
          <linearGradient id="glassB" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity=".92" />
            <stop offset=".36" stopColor="#d8f7f5" stopOpacity=".52" />
            <stop offset=".72" stopColor="#ff815e" stopOpacity=".9" />
            <stop offset="1" stopColor="#fff4ed" stopOpacity=".7" />
          </linearGradient>
          <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset=".45" stopColor="#00a99e" />
            <stop offset="1" stopColor="#ff815e" />
          </linearGradient>
          <filter id="softShadow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="17" />
          </filter>
          <filter id="glassBlur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
        </defs>
        <ellipse cx="390" cy="550" rx="260" ry="35" fill="#7cbfba" opacity=".18" filter="url(#softShadow)" />
        <ellipse cx="400" cy="565" rx="180" ry="17" fill="#ff9b7c" opacity=".14" filter="url(#softShadow)" />
        <path d="M80 480 C175 360 245 245 400 170 S640 115 700 65" fill="none" stroke="#a8c9c8" strokeWidth="2" opacity=".42" />
        <path d="M70 510 C210 445 300 490 425 410 S635 260 690 110" fill="none" stroke="#b7d8d6" strokeWidth="1.5" opacity=".5" />
        <g className="home-sculpture__float">
          <path d="M285 90 C350 35 440 68 455 142 C473 232 404 322 344 410 C304 468 225 472 190 418 C151 357 219 275 245 205 C262 158 245 126 285 90Z" fill="url(#glassA)" stroke="#7edbd4" strokeWidth="5" opacity=".92" />
          <path d="M285 90 C330 58 394 66 419 111 C452 172 398 264 337 351 C296 409 261 447 220 426" fill="none" stroke="#ffffff" strokeWidth="9" opacity=".72" />
          <path d="M282 102 C335 76 389 100 394 153 C402 220 334 308 275 389" fill="none" stroke="#006f70" strokeWidth="18" opacity=".26" filter="url(#glassBlur)" />
          <path d="M185 270 C220 220 291 220 360 264 L575 405 C628 441 627 500 582 529 C544 552 501 531 458 504 L223 357 C174 327 157 305 185 270Z" fill="url(#glassB)" stroke="#f5a18a" strokeWidth="5" opacity=".95" />
          <path d="M192 276 C232 242 282 260 337 294 L560 435 C599 460 603 494 580 512" fill="none" stroke="#ffffff" strokeWidth="10" opacity=".86" />
          <path d="M208 350 C258 383 324 414 392 456 C469 505 523 533 566 511" fill="none" stroke="#ff754e" strokeWidth="13" opacity=".55" />
          <path d="M414 220 C455 180 501 183 528 218 C557 256 539 305 509 352 L444 457 C416 502 365 522 329 493 C294 465 314 421 342 376Z" fill="url(#glassA)" stroke="#d9ffff" strokeWidth="5" opacity=".72" />
          <path d="M442 227 C477 205 507 220 514 251 C524 291 485 346 451 399" fill="none" stroke="#ffffff" strokeWidth="8" opacity=".85" />
          <path d="M204 286 C250 247 298 273 345 302 L563 438" fill="none" stroke="url(#edge)" strokeWidth="3" opacity=".9" />
        </g>
        <circle cx="682" cy="88" r="18" fill="#15232b" />
        <circle cx="676" cy="81" r="8" fill="#ffffff" opacity=".9" />
        <circle cx="689" cy="95" r="6" fill="#8ca5a8" />
      </svg>
      <div className="home-sculpture__reflection" />
    </div>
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
      gsap.from(".home-hero__copy > *", { y: 28, opacity: 0, duration: 0.85, stagger: 0.1, ease: "power3.out", delay: 0.2 });
      gsap.from(".home-sculpture", { scale: 0.88, opacity: 0, rotate: -5, duration: 1.25, ease: "power3.out", delay: 0.25 });
      gsap.to(".home-sculpture__float", { y: -13, rotate: 1.5, duration: 4.5, ease: "sine.inOut", yoyo: true, repeat: -1, transformOrigin: "50% 50%" });
      gsap.utils.toArray<HTMLElement>(".reveal-on-scroll").forEach((element) => {
        gsap.from(element, { y: 42, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 86%", once: true } });
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef} className="noor-home">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero__inner">
          <div className="home-hero__copy">
            <p className="eyebrow">DIGITAL EXPERIENCES STUDIO</p>
            <h1 id="home-title">We turn ideas<br />into digital<br /><span>experiences.</span></h1>
            <p className="home-hero__description">Websites, web applications and digital products<br className="desktop-break" /> designed to help businesses grow.</p>
            <div className="home-hero__actions">
              <Link href="#work" className="button-primary">Explore Our Work <span>↗</span></Link>
              <Link href="#contact" className="button-text">Start a Project <span>↗</span></Link>
            </div>
          </div>
          <HeroSculpture />
          <a className="scroll-cue" href="#work"><span className="scroll-cue__mouse"><i /></span><span>Scroll to explore</span></a>
        </div>
      </section>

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
        <a href="mailto:hello@noortechnologies.in" className="button-primary">Start a conversation <span>↗</span></a>
      </section>
    </main>
  );
}
