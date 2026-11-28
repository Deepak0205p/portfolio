"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Github } from "lucide-react";

const LINKS = [
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/beyond", label: "Beyond" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const classes = [scrolled ? "scrolled" : "", open ? "nav-open" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <header id="navbar" className={classes || undefined}>
      <div className="nav-inner">
        <Link href="/" className="logo mono" onClick={() => setOpen(false)}>
          dsp@ai:~$
        </Link>
        <nav className="nav-links" id="navLinks">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </nav>
        <a
          className="nav-cta"
          href="https://github.com/Deepak0205p"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github size={16} />
          GitHub
        </a>
        <button
          className="nav-burger"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
