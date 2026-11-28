"use client";

import { useEffect, useRef, useState } from "react";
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
  const logoSet = [...technologies, ...technologies];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!sectionRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".noor-integrations__heading", {
        y: 20, opacity: 0, duration: .8, ease: "power3.out",
        scrollTrigger: { trigger: ".noor-integrations", start: "top 80%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="noor-integrations" id="stack" ref={sectionRef} aria-labelledby="noor-integrations-title">
      <div className="noor-integrations__heading">
        <span className="noor-integrations__eyebrow">OUR TOOLKIT</span>
        <h2 id="noor-integrations-title">The tools behind the experience.</h2>
        <p>Carefully chosen technologies. Thoughtfully connected to turn ambitious ideas into digital products.</p>
      </div>
      <div className="noor-integrations__marquee" aria-label="Technologies we work with">
        <div className="noor-integrations__track">
          {logoSet.map((technology, index) => (
            <div className="noor-integrations__item" key={technology.name + index}>
              <img src={`https://cdn.simpleicons.org/${technology.icon}/${technology.color}`} alt="" loading="lazy" />
              <span>{technology.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


const capabilities=[
{id:"web",n:"01",title:"Web experiences",desc:"Fast, responsive websites that make your brand clear and memorable.",detail:"Thoughtful digital foundations, crafted around your audience and business goals.",stack:["Next.js","React","TypeScript"],symbol:"W/",tone:"teal"},
{id:"apps",n:"02",title:"Web applications",desc:"Useful products, built around real workflows.",detail:"Purpose-built applications with considered interfaces, reliable architecture and room to grow.",stack:["React","TypeScript","APIs"],symbol:"{ }",tone:"orange"},
{id:"commerce",n:"03",title:"E-commerce",desc:"A smoother path from discovery to checkout.",detail:"Customer-friendly storefronts and shopping journeys that make buying feel effortless.",stack:["Next.js","Payments","Commerce"],symbol:"↗",tone:"violet"},
{id:"motion",n:"04",title:"Motion & interaction",desc:"Details that make digital feel alive.",detail:"Scroll-led storytelling and tactile micro-interactions that add clarity and character.",stack:["GSAP","ScrollTrigger","Motion"],symbol:"✳",tone:"coral"},
{id:"three",n:"05",title:"3D experiences",desc:"A more expressive way to tell your story.",detail:"Exploratory 3D visuals and immersive web moments for distinctive brands.",stack:["Three.js","WebGL","3D"],symbol:"◌",tone:"mint"}];
function CapabilitiesSection(){
 const [selected,setSelected]=useState("web"); const ref=useRef<HTMLElement>(null);
 const active=capabilities.find(x=>x.id===selected)??capabilities[0];
 useEffect(()=>{gsap.registerPlugin(ScrollTrigger);if(!ref.current||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const ctx=gsap.context(()=>{gsap.from(".noor-capabilities__intro",{y:24,opacity:0,duration:.8,scrollTrigger:{trigger:ref.current,start:"top 80%",once:true}});gsap.from(".noor-capabilities__feature,.noor-capabilities__tile",{y:20,opacity:0,stagger:.08,duration:.65,scrollTrigger:{trigger:".noor-capabilities__layout",start:"top 82%",once:true}})},ref);return()=>ctx.revert()},[]);
 return <section className="noor-capabilities" id="services" ref={ref} aria-labelledby="noor-capabilities-title"><div className="noor-capabilities__inner">
 <header className="noor-capabilities__intro"><div><span className="noor-capabilities__eyebrow"><i/> WHAT WE BUILD</span><h2 id="noor-capabilities-title">The NOOR<br/><em>experience.</em></h2></div><p>Design and technology, brought together to create digital experiences with purpose.</p></header>
 <div className="noor-capabilities__layout"><article className={`noor-capabilities__feature noor-capabilities__feature--${active.tone}`} aria-live="polite"><div className="noor-capabilities__feature-top"><span>SELECTED CAPABILITY / {active.n}</span><span>NOOR® STUDIO</span></div><div className="noor-capabilities__art" aria-hidden="true"><i/><i/><b>{active.symbol}</b><small>DESIGNED TO MOVE YOU FORWARD</small><em>{active.n}</em></div><div className="noor-capabilities__feature-copy"><span>WHAT WE CREATE</span><h3>{active.title}</h3><p>{active.detail}</p><div className="noor-capabilities__tags">{active.stack.map(x=><span key={x}>{x}</span>)}</div></div></article>
 <div className="noor-capabilities__tiles" aria-label="Explore capabilities">{capabilities.map(x=><button key={x.id} type="button" aria-pressed={selected===x.id} onClick={()=>setSelected(x.id)} className={`noor-capabilities__tile ${selected===x.id?"is-active":""}`}><small>{x.n}</small><b>{x.symbol}</b><strong>{x.title}</strong><span>{x.desc}</span><i>↗</i></button>)}</div></div>
 <div className="noor-capabilities__foot"><span>DESIGN WITH CLARITY. BUILD WITH INTENTION.</span><a href="#contact">Have something in mind? <b>Let&apos;s talk ↗</b></a></div></div></section>;
}
\nfunction AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!sectionRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".about20__copy", {
        y: 28, opacity: 0, duration: .9, ease: "power3.out",
        scrollTrigger: { trigger: ".about20", start: "top 72%", once: true },
      });
      gsap.from(".about20__portrait", {
        y: 35, opacity: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".about20", start: "top 72%", once: true },
      });
      gsap.from(".about20__signature-image", {
        y: 12, opacity: 0, duration: .7, delay: .25, ease: "power2.out",
        scrollTrigger: { trigger: ".about20", start: "top 72%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="about20" id="about" ref={sectionRef} aria-label="About the founder">
      <div className="about20__inner">
        <div className="about20__copy">
          <div className="about20__byline"><span>Founder</span><strong>Mo Shahbaj</strong></div>
          <p className="about20__statement">I am a creator, thinker, and builder who believes in crafting digital experiences that feel clear, useful, and genuinely connect with people.</p>
          <p className="about20__statement">At NOOR, I bring ideas to life through thoughtful design and purposeful technology — building websites and digital products that help businesses move forward.</p>
          <div className="about20__signature-wrap">
            <span>FOUNDER · NOOR TECHNOLOGIES</span>
            <img
              className="about20__signature-image"
              src="/noor-technologies-signature.png"
              alt="NOOR Technologies handwritten logo and founder signature"
              width={520}
              height={293}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div className="about20__portrait" aria-label="Founder portrait area">
          <div className="about20__brand-mark">
            <img
              src="/logo.png"
              alt="NOOR Technologies original logo"
              width={916}
              height={916}
              loading="lazy"
              decoding="async"
            />
          </div>
          <span className="about20__portrait-caption">NOOR TECHNOLOGIES / REWA, INDIA</span>
        </div>
      </div>
    </section>
  );
}

const teamMembers = [
  { initials: "MS", name: "Mo Shahbaj", role: "Founder & Creative Director", department: "Leadership", tone: "founder" },
  { initials: "D", name: "Design Collaborators", role: "Visual Design & Experience", department: "Design", tone: "design" },
  { initials: "E", name: "Engineering Collaborators", role: "Web Development & Technology", department: "Engineering", tone: "engineering" },
];

function TeamSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!sectionRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".team38__intro", {
        y: 24,
        opacity: 0,
        duration: .8,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 78%", once: true },
      });
      gsap.from(".team38__card", {
        y: 34,
        opacity: 0,
        scale: .98,
        duration: .8,
        stagger: .13,
        ease: "power3.out",
        scrollTrigger: { trigger: ".team38__grid", start: "top 82%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="team38" id="team" ref={sectionRef} aria-labelledby="team38-title">
      <div className="team38__inner">
        <div className="team38__intro">
          <span className="team38__eyebrow">THE PEOPLE BEHIND NOOR</span>
          <h2 id="team38-title">Small by design.<br /><em>Driven by craft.</em></h2>
          <p>A focused creative direction, supported by a flexible network of specialists who care about the details.</p>
        </div>
        <div className="team38__grid">
          {teamMembers.map((member) => (
            <article className={`team38__card team38__card--${member.tone}`} key={member.tone}>
              <div className="team38__avatar" aria-hidden="true">
                <span>{member.initials}</span>
                <i />
              </div>
              <div className="team38__profile">
                <h3>{member.name}</h3>
                <p>{member.role}</p>
                <span className="team38__badge">{member.department}</span>
              </div>
            </article>
          ))}
        </div>
        <p className="team38__note">A core creative lead, with trusted collaborators brought in around each project.</p>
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

function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!footerRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".noor-footer19__support, .noor-footer19__nav, .noor-footer19__brand-panel", {
        y: 22, opacity: 0, duration: .75, stagger: .12, ease: "power3.out",
        scrollTrigger: { trigger: footerRef.current, start: "top 82%", once: true },
      });
      gsap.from(".noor-footer19__signature", {
        y: 18, opacity: 0, scale: .97, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".noor-footer19__brand-panel", start: "top 88%", once: true },
      });
    }, footerRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer className="noor-footer19" id="footer" ref={footerRef}>
      <div className="noor-footer19__inner">
        <div className="noor-footer19__support">
          <div className="noor-footer19__support-intro">
            <span className="noor-footer19__eyebrow">HERE WHEN YOU NEED US</span>
            <h2>Let&apos;s make<br /><em>something matter.</em></h2>
          </div>
          <a className="noor-footer19__support-item" href="#contact">
            <span className="noor-footer19__support-icon">↗</span>
            <span><small>HAVE A PROJECT IN MIND?</small><strong>Start a conversation</strong></span>
            <span className="noor-footer19__arrow">↗</span>
          </a>
          <a className="noor-footer19__support-item" href="#top">
            <span className="noor-footer19__support-icon">⌂</span>
            <span><small>BASED IN</small><strong>Rewa, India · Working worldwide</strong></span>
            <span className="noor-footer19__arrow">↗</span>
          </a>
        </div>

        <div className="noor-footer19__nav">
          <div className="noor-footer19__nav-brand">
            <img src="/logo.png" alt="NOOR Technologies" width={78} height={78} loading="lazy" />
            <p>Thoughtful websites, web applications and digital experiences, built with purpose.</p>
          </div>
          <div className="noor-footer19__groups">
            <details open>
              <summary>Explore <span>+</span></summary>
              <a href="#work">Selected work</a>
              <a href="#about">About NOOR</a>
              <a href="#team">Our people</a>
            </details>
            <details open>
              <summary>What we do <span>+</span></summary>
              <a href="#services">Websites</a>
              <a href="#services">Web applications</a>
              <a href="#services">E-commerce</a>
            </details>
            <details open>
              <summary>Connect <span>+</span></summary>
              <a href="#contact">Start a project</a>
              <a href="https://github.com/NoorTechnologies" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="#top">Back to top ↑</a>
            </details>
          </div>
        </div>

        <div className="noor-footer19__brand-panel">
          <div className="noor-footer19__brand-panel-copy">
            <span className="noor-footer19__eyebrow">INDEPENDENT DIGITAL STUDIO · REWA, INDIA</span>
            <p>Design with clarity.<br />Build with intention.</p>
          </div>
          <img className="noor-footer19__signature" src="/noor-technologies-signature.png" alt="NOOR Technologies original handwritten signature" width={520} height={293} loading="lazy" decoding="async" />
        </div>

        <div className="noor-footer19__legal">
          <span>© 2026 NOOR Technologies. All rights reserved.</span>
          <span>DESIGN · DEVELOPMENT · DIGITAL EXPERIENCES</span>
        </div>
      </div>
    </footer>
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
    <main id="top" ref={pageRef} className="noor-home">
      <CinematicHero />
      <IntegrationSection />
      <AboutSection />
      <TeamSection />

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

      <CapabilitiesSection />\n      <AboutSection />\n      <TeamSection />\n\n      <section className="brand-statement reveal-on-scroll">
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
      <SiteFooter />
    </main>
  );
}
