import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import WhyChooseUs from "@/components/WhyChooseUs";
import Contact from "@/components/contact";


export default function Home() {

  return (

    <main className="bg-[#050B14]">

      <Navbar />

      <Hero />

      <About />

      <Services />

      <Portfolio />

      <WhyChooseUs />

      <Contact />

    </main>

  );

}