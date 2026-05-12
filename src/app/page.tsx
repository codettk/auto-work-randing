import Nav from "@/components/nav/Nav";
import Hero from "@/components/sections/Hero/Hero";
import Problem from "@/components/sections/Problem";
import Process from "@/components/sections/Process";
import Cases from "@/components/sections/Cases";
import BuiltCases from "@/components/sections/BuiltCases/BuiltCases";
import Calculator from "@/components/sections/Calculator";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import Company from "@/components/sections/Company";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Process />
        <Cases />
        <BuiltCases />
        <Calculator />
        <Testimonials />
        <Pricing />
        <FAQ />
        <Company />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
