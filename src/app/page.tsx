import Preloader from "@/components/portfolio/Preloader";
import Cursor from "@/components/portfolio/Cursor";
import Scene3D from "@/components/portfolio/Scene3D";
import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import Marquee from "@/components/portfolio/Marquee";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
import Beyond from "@/components/portfolio/Beyond";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";
import ScrollReveal from "@/components/portfolio/ScrollReveal";

export default function Home() {
  return (
    <div className="page-shell">
      <Preloader />
      <Cursor />
      <Scene3D />
      <div className="bg-vignette" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Beyond />
        <Contact />
      </main>
      <Footer />
      <ScrollReveal />
    </div>
  );
}
