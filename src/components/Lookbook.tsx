import Image from "next/image";
import RevealImage from "./ui/RevealImage";

export default function Lookbook() {
  return (
    <section className="lookbook" aria-labelledby="lookbook-heading">
      <div className="lookbook-opening">
        <figure id="lookbook-01">
          <RevealImage className="photo">
            <Image src="/images/dress-forms.webp" alt="Five black dress forms silhouetted against a bright wall" fill sizes="100vw" />
          </RevealImage>
        </figure>
        <h2 id="lookbook-heading">Lookbook</h2>
      </div>
    </section>
  );
}
