"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function FloatingNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<HTMLAnchorElement[]>([]);

  useEffect(() => {
    if (!navRef.current) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (motion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -24, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "power3.out", delay: 0.12 },
      );
    }, navRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!menuRef.current) return;
    const items = menuItemsRef.current.filter(Boolean);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (menuOpen) {
      gsap.set(menuRef.current, { display: "block" });
      gsap.fromTo(
        menuRef.current,
        { autoAlpha: 0, y: -8, scale: 0.985 },
        { autoAlpha: 1, y: 0, scale: 1, duration: motion ? 0 : 0.32, ease: "power2.out" },
      );
      gsap.fromTo(
        items,
        { y: 8, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: motion ? 0 : 0.28, stagger: motion ? 0 : 0.045, delay: motion ? 0 : 0.06, ease: "power2.out" },
      );
    } else {
      gsap.to(menuRef.current, {
        autoAlpha: 0,
        y: -6,
        duration: motion ? 0 : 0.18,
        ease: "power1.in",
        onComplete: () => gsap.set(menuRef.current, { display: "none" }),
      });
    }
  }, [menuOpen]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header ref={navRef} className="noor-nav-shell">
      <nav className="noor-nav" aria-label="Main navigation">
        <Link className="noor-nav__brand" href="/" aria-label="NOOR Technologies home" onClick={closeMenu}>
          <Image src="/logo.png" alt="NOOR Technologies" width={150} height={64} priority />
        </Link>

        <div className="noor-nav__links">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="noor-nav__link">
              {link.label}
            </Link>
          ))}
        </div>

        <Link className="noor-nav__cta" href="#contact" onClick={closeMenu}>
          Let&apos;s Talk <span aria-hidden="true">↗</span>
        </Link>

        <button
          type="button"
          className={`noor-nav__menu-toggle${menuOpen ? " is-open" : ""}`}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="noor-mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </nav>

      <div
        ref={menuRef}
        id="noor-mobile-menu"
        className="noor-nav__mobile-menu"
        aria-hidden={!menuOpen}
        style={{ display: "none" }}
      >
        <div className="noor-nav__mobile-topline">
          <span>EXPLORE NOOR</span>
          <span>MENU / 01—04</span>
        </div>
        <div className="noor-nav__mobile-links">
          {links.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              ref={(node) => {
                if (node) menuItemsRef.current[index] = node;
              }}
              className="noor-nav__mobile-link"
              tabIndex={menuOpen ? 0 : -1}
              onClick={closeMenu}
            >
              <span className="noor-nav__mobile-index">0{index + 1}</span>
              <span>{link.label}</span>
              <span className="noor-nav__mobile-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
        <p className="noor-nav__mobile-note">Design. Develop. Deliver.</p>
      </div>
    </header>
  );
}
