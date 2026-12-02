import Image from "next/image";
import RevealImage from "./ui/RevealImage";

const images = [
  { src: "/images/cutting-table.webp", alt: "Hands beside paper patterns on a cutting table", caption: "Cutting table · Branislav Rodman", sizes: "(max-width: 700px) 88vw, 60vw" },
  { src: "/images/sewing-room.webp", alt: "Sewing machines and thread spools seen through a window", caption: "Sewing room · Trương Tuyết Ly", sizes: "(max-width: 700px) 52vw, 31vw" },
];

export default function StaggeredGallery() {
  return (
    <section className="construction spread" aria-labelledby="construction-heading">
      <header className="gallery-intro">
        <h2 id="construction-heading" className="editorial-label">Process photographs</h2>
        <p>Paper patterns spread across a cutting table. Thread spools stand beside sewing machines. These photographs focus on the tools and surfaces that precede the finished garment.</p>
      </header>
      {images.map(({ src, alt, caption, sizes }) => (
        <figure key={src}>
          <RevealImage className="photo">
            <Image src={src} alt={alt} fill sizes={sizes} />
          </RevealImage>
          <figcaption className="caption">{caption}</figcaption>
        </figure>
      ))}
    </section>
  );
}
