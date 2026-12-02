import Image from "next/image";
import RevealImage from "./ui/RevealImage";

const studies = [
  { id: "study-01", title: "Front view", detail: "The seams trace the curve of the waist.", image: "/images/study-01.png", alt: "Ivory corset suspended from a wooden hanger", sizes: "(max-width: 700px) 48vw, 32vw" },
  { id: "study-02", title: "Back lacing", detail: "Crossed laces draw the back edges together.", image: "/images/study-02.png", alt: "Corset laced up the back on a model", sizes: "(max-width: 700px) 42vw, 28vw" },
  { id: "study-03", title: "Boning channels", detail: "Parallel rows of stitching mark where the stays sit.", image: "/images/craft-01.png", alt: "Close-up of the stitched channels in a corset panel", sizes: "(max-width: 700px) 70vw, 24vw" },
];

export default function CorsetStudies() {
  return (
    <section id="works" className="works" aria-labelledby="studies-heading">
      <div className="works-cover dark">
        <RevealImage className="photo">
          <Image src="/images/thread-spools.webp" alt="A hand in motion above rows of spools" fill sizes="100vw" />
        </RevealImage>
        <div className="works-title">
          <h2 id="studies-heading">Selected <em>works</em></h2>
          <a href="#studies" className="text-link">View the studies <span aria-hidden="true">↘</span></a>
        </div>
      </div>
      <div className="works-studies spread" id="studies">
        <header className="gallery-intro">
          <h3 className="editorial-label">Illustrative corsetry studies</h3>
          <p>A corset can be read from the outside in. Its silhouette gives the first impression, while lacing and stitched channels show how that shape is held.</p>
        </header>
        {studies.map(({ id, title, detail, image, alt, sizes }) => (
          <figure id={id} className="work" key={id}>
            <RevealImage className="photo">
              <Image src={image} alt={alt} fill sizes={sizes} />
            </RevealImage>
            <figcaption className="caption"><strong>{title}.</strong> {detail}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
