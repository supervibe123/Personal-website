"use client";

import { useEffect, useState } from "react";
import { FileDown, Menu } from "lucide-react";

import { ScrollReadout } from "@/components/scroll-readout";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { assetPath } from "@/lib/asset-path";
import { profile } from "@/lib/content";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.83v1.5h.05c.53-.95 1.84-1.95 3.79-1.95 4.05 0 4.8 2.53 4.8 5.82v5.63h-4v-4.99c0-1.19-.02-2.72-1.66-2.72-1.66 0-1.92 1.3-1.92 2.63v5.08h-3.9v-11Z" />
    </svg>
  );
}

export function SiteHeader() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(`#${visible.target.id}`);
      },
      { rootMargin: "-18% 0px -66%", threshold: [0.05, 0.2, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <a aria-label="James Mills Paquin, back to top" className="hdr-cell hdr-logo" href="#top">
        MP
      </a>

      <div className="hdr-cell hdr-tag">
        <span>Analytics, automation &amp; applied AI</span>
        <ScrollReadout />
      </div>

      <nav aria-label="Primary navigation" className="hdr-cell hdr-nav">
        {links.map((link) => (
          <a
            aria-current={activeSection === link.href ? "location" : undefined}
            className={activeSection === link.href ? "is-active" : undefined}
            href={link.href}
            key={link.href}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="hdr-cell hdr-icons">
        <a aria-label="LinkedIn profile (opens in a new tab)" href={profile.linkedin} rel="noreferrer" target="_blank">
          <LinkedInIcon />
        </a>
        <a aria-label="Download résumé (PDF)" download href={assetPath(profile.resume)}>
          <FileDown aria-hidden="true" strokeWidth={1.6} />
        </a>
      </div>

      <div className="hdr-cell hdr-toggle">
        <ThemeToggle />
      </div>

      <div className="hdr-cell hdr-note">
        <p>Based in {profile.location}.</p>
        <p>
          Graduating May 2027 →<a href="#contact">Say hello</a>
        </p>
      </div>

      <div className="hdr-cell hdr-menu">
        <Sheet>
          <SheetTrigger asChild>
            <button aria-label="Open navigation" className="icon-button" type="button">
              <Menu aria-hidden="true" strokeWidth={1.6} />
            </button>
          </SheetTrigger>
          <SheetContent className="mobile-sheet" side="right">
            <SheetHeader className="p-0">
              <SheetTitle className="label">James Mills Paquin</SheetTitle>
              <SheetDescription className="sr-only">
                Navigate the portfolio or download Mills Paquin’s résumé.
              </SheetDescription>
            </SheetHeader>
            <nav aria-label="Mobile navigation" className="mt-8 flex flex-col border-t">
              {links.map((link, index) => (
                <SheetClose asChild key={link.href}>
                  <a className="mobile-nav-link" href={link.href}>
                    {link.label}
                    <span>0{index + 1}</span>
                  </a>
                </SheetClose>
              ))}
            </nav>
            <a className="block-link mt-6 border" download href={assetPath(profile.resume)}>
              <span className="label">PDF</span>
              <strong>
                Résumé <span aria-hidden="true" className="arrow arrow-down">↓</span>
              </strong>
            </a>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
