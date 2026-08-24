import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Servicios } from "@/components/servicios";
import { Planes } from "@/components/planes";
import { ComoFunciona } from "@/components/como-funciona";
import { Faq } from "@/components/faq";
import { Cta, Footer } from "@/components/cta-footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Servicios />
        <Planes />
        <ComoFunciona />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
