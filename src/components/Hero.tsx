import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-heading">
      <div className="hero-portrait photo">
        <Image
          src="/images/hero.png"
          alt="Illustrative portrait of a model in an ivory corset"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 700px) 100vw, 79vw"
        />
      </div>
      <div className="hero-copy">
        <h1 id="hero-heading">BYURTINE</h1>
        <p>An independent<br />corsetry atelier</p>
        <a href="#works" className="text-link" id="hero-cta">
          Selected works <span aria-hidden="true">↘</span>
        </a>
      </div>
    </section>
  );
}
