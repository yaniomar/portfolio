import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ContactDock from "@/components/ContactDock";
import { ScrollReveal } from "@/lib/useScrollReveal";
import Timeline from "@/components/Timeline";

export default function Page() {
  return (
    <main>
      <Navbar />
      <ScrollReveal><Hero /></ScrollReveal>
      <ScrollReveal delay={0.1}><Timeline /></ScrollReveal>
      <ScrollReveal delay={0.2}><Skills /></ScrollReveal>
      <ScrollReveal delay={0.3}><Contact /></ScrollReveal>
      <ScrollReveal delay={0.4}><Footer /></ScrollReveal>
      <ContactDock />
    </main>
  );
}
