import Image from "next/image";
import RevealImage from "./ui/RevealImage";

export default function AtelierIntro() {
  return (
    <section id="atelier" className="atelier spread" aria-labelledby="atelier-heading">
      <div className="atelier-copy">
        <p className="editorial-label">The atelier</p>
        <h2 id="atelier-heading">A garment takes <em>shape</em> around the body.</h2>
      </div>
      <figure className="atelier-patterns">
        <RevealImage className="photo">
          <Image
            src="/images/paper-patterns.webp"
            alt="A hand lifting a paper pattern from cloth"
            fill
            sizes="(max-width: 700px) 65vw, 42vw"
          />
        </RevealImage>
        <figcaption className="caption">Paper pattern and chalk marks · Branislav Rodman</figcaption>
      </figure>
      <figure className="atelier-form">
        <RevealImage className="photo" drift>
          <Image
            src="/images/window-form.webp"
            alt="A cloth dress form in directional window light"
            fill
            sizes="(max-width: 700px) 35vw, 24vw"
          />
        </RevealImage>
        <figcaption className="caption">Dress form · Morgan Vander Hart</figcaption>
      </figure>
    </section>
  );
}
