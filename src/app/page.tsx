import Navigation from "@/components/Navigation";
import Archive from "@/components/Archive";
import Hero from "@/components/Hero";
import AtelierIntro from "@/components/AtelierIntro";
import StaggeredGallery from "@/components/StaggeredGallery";
import CorsetStudies from "@/components/CorsetStudies";
import Lookbook from "@/components/Lookbook";
import ContactForm from "@/components/ContactForm";
import DesignerIntro from "@/components/DesignerIntro";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <section className="studio-intro spread" aria-labelledby="studio-intro-heading">
          <p className="studio-byline">By Urtine</p>
          <h2 id="studio-intro-heading">
            Rooted in tradition.
            <em>Designed for the present.</em>
          </h2>
          <p className="studio-intro-copy">
            BYURTINE is an independent corsetry atelier by Urtine. Drawing on the history of garment construction, the atelier explores the corset as a piece of contemporary dress — its shape, its possibilities and its relationship with the body.
          </p>
          <a href="#atelier" className="text-link studio-intro-link">Discover the atelier</a>
        </section>
        <AtelierIntro />
        <DesignerIntro />
        <Archive />
        <CorsetStudies />
        <StaggeredGallery />
        <Lookbook />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
