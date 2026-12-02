import Image from "next/image";
import RevealImage from "./ui/RevealImage";

const leoty = "https://www.metmuseum.org/art/collection/search/82433";
const lautrec = "https://www.metmuseum.org/art/collection/search/334102";
const patent = "https://patents.google.com/patent/US442552A/en";

export default function Archive() {
  return (
    <section id="archive" className="archive spread" aria-labelledby="archive-heading">
      <header className="archive-imprint">
        <span className="editorial-label">BYURTINE — Research notes</span>
        <span className="caption">No. 001</span>
      </header>
      <div className="archive-copy">
        <h2 id="archive-heading">On <em>corsetry.</em></h2>
        <p>Maison Léoty’s 1891 silk corset curves at the waist and rounds over the belly. Five years later, Toulouse-Lautrec pictured the garment in the act of being fastened.</p>
        <a className="text-link" href="#mr-pearl">Read the journal <span aria-hidden="true">↘</span></a>
      </div>
      <figure className="archive-plate">
        <RevealImage className="photo">
          <Image src="/images/maison-leoty-1891.webp" alt="Patterned silk corset with a curved front fastening" fill sizes="(max-width: 700px) 53vw, 31vw" />
        </RevealImage>
        <figcaption className="caption">
          <a href={leoty}>Maison Léoty, <cite>Corset</cite>, 1891 · The Met</a>
        </figcaption>
      </figure>
      <figure className="archive-illustration">
        <RevealImage className="photo">
          <Image src="/images/toulouse-lautrec-corset.webp" alt="A woman fastening her corset beside a seated man" fill sizes="(max-width: 700px) 42vw, 22vw" />
        </RevealImage>
        <figcaption className="caption">
          <a href={lautrec}>Henri de Toulouse-Lautrec, <cite>Fastening a Corset</cite>, 1896 · The Met</a>
        </figcaption>
      </figure>
      <div className="archive-notes" role="group" aria-label="The lineage of corsetry">
        <p className="archive-notes-label editorial-label">From foundation to fashion</p>
        <article id="mr-pearl" className="archive-feature">
          <h3>Mr. Pearl</h3>
          <div className="archive-note-spread">
            <figure className="archive-portrait">
              <RevealImage className="photo">
                <Image src="/images/mr-pearl-obrien.webp" alt="Mr. Pearl in a black corset, holding a curved length of boning" fill sizes="(max-width: 560px) 36vw, (max-width: 900px) 240px, 19vw" />
              </RevealImage>
              <figcaption className="caption">
                <a href="https://www.michaeljamesobrien.com/portraits"><cite>Mr. Pearl, Studio, NYC</cite>, 1994 · Michael James O’Brien</a>
              </figcaption>
            </figure>
            <div>
              <p>Mr. Pearl made the corseted silhouette part of the spectacle, dressing Susanne Bartsch for the 1989 Love Ball and going on to work with Paris couturiers including Christian Lacroix.</p>
              <a className="text-link" href="https://exhibitions.fitnyc.edu/fashion-underground/2015/06/15/mr-pearl/">The Museum at FIT <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </article>
        <article className="archive-sidebar">
          <h3>Michaela Stark</h3>
          <div className="archive-note-spread">
            <figure className="archive-patent">
              <RevealImage className="photo">
                <Image src="/images/stone-corset-patent.webp" alt="Patent sheet with a corset drawing and diagrams of lacing and fastening details" fill sizes="(max-width: 560px) 36vw, (max-width: 900px) 240px, 19vw" />
              </RevealImage>
              <figcaption className="caption"><a href={patent}>James Stone, corset patent, 1890 · US 442,552</a></figcaption>
            </figure>
            <div>
              <p>Stark used corsetry and string to shape body scans for The Met’s <cite>Costume Art</cite> exhibition. Her silk-and-steel <cite>Twisted</cite> is held by its Costume Institute.</p>
              <a className="text-link" href="https://www.metmuseum.org/art/collection/search/931350"><span><cite>Twisted</cite> at The Met</span><span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
