import About from "@/components/About";
import CTA from "@/components/CTA";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Header from "@/components/header";
import Hero from "@/components/Hero";
import HotlineFloating from "@/components/hotline-floating";
import Maps from "@/components/Maps";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";


export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <Features />
      <Services />
      <Testimonials />
      <Maps />
      <CTA />
      <Footer />
      <HotlineFloating />
    </main>
  );
}