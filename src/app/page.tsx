import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Characters from "@/components/Characters";
import Events from "@/components/Events";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Characters />
        <Events />
        <Stats />
        <Testimonials />
        <Blog />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
