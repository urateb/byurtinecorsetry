"use client";

import { useEffect, useState } from "react";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 32);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="nav-inner">
        <a href="/" className="nav-wordmark" aria-label="BYURTINE homepage">BYURTINE</a>
        <nav aria-label="Primary navigation">
          <a href="#atelier">Atelier</a>
          <a href="#works">Works</a>
          <a href="#archive">Archive</a>
          <a href="#contact">Contact</a>
          <a className="nav-instagram" href="https://instagram.com/byurtine" target="_blank" rel="noopener noreferrer" aria-label="BYURTINE on Instagram (opens in new tab)">Instagram</a>
        </nav>
      </div>
    </header>
  );
}
