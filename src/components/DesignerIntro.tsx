import Image from "next/image";
import RevealImage from "./ui/RevealImage";

export default function DesignerIntro() {
  return (
    <section className="atelier-study dark" aria-labelledby="designer-heading">
      <figure className="atelier-lacing">
        <RevealImage className="photo">
          <Image src="/images/study-02.png" alt="A corset laced along the back" fill sizes="(max-width: 700px) 100vw, 49vw" />
        </RevealImage>
      </figure>
      <div className="atelier-study-copy">
        <h2 id="designer-heading">Structure <em>and</em> silhouette.</h2>
        <p>BYURTINE explores the corset through the lines that give it shape. A seam traces a curve. Lacing changes the fit.</p>
        <a href="#archive" className="text-link">The corset in context <span aria-hidden="true">↘</span></a>
      </div>
    </section>
  );
}
