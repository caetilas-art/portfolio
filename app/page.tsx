import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Portfolio from "@/components/Portfolio";
import Backstage from "@/components/Backstage";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* 1. Foto & audiovisual em primeiro lugar */}
        <Hero />
        {/* Faixa de transição: double marquee ligado à rolagem */}
        <Marquee />
        {/* 2. Vitrine com filtros + lightbox */}
        <Portfolio />
        {/* 3. Diferencial: desenvolvimento full-stack */}
        <Backstage />
        {/* 4. Trajetória + direcionamento para a Cato Mídias */}
        <About />
        {/* 5. Seletor de serviço → WhatsApp */}
        <Contact />
      </main>
      <Footer />
    </>
  );
}
