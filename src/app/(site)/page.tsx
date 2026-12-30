import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Demos } from "@/components/Demos";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Included } from "@/components/Included";
import { Pricing } from "@/components/Pricing";
import { Process } from "@/components/Process";
import { RevealMain } from "@/components/RevealMain";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Demos />
        <Included />
        <Pricing />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
      <RevealMain />
    </>
  );
}
