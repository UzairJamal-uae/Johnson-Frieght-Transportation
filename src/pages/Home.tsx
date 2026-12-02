import Hero from "@/src/components/Hero";
import Stats from "@/src/components/Stats";
import ProblemSolution from "@/src/components/ProblemSolution";
import Services from "@/src/components/Services";
import WhyChooseUs from "@/src/components/WhyChooseUs";
import CaseStudies from "@/src/components/CaseStudies";
import PerformanceGraphs from "@/src/components/PerformanceGraphs";
import ContactForm from "@/src/components/ContactForm";
import Map from "@/src/components/Map";
import About from "@/src/components/About"
import Partners from "@/src/components/Partners"
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main>
      <Hero />
      {/*<Stats />
      <About />*/}
      <div>
        <section className="relative bg-white pt-36 pb-24 md:pt-44 md:pb-32 overflow-hidden">

      {/* Subtle Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="max-w-4xl mx-auto text-center">

          {/* Small Label */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-8">
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
              Reliable Freight Solutions
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gray-950 leading-tight tracking-tight mb-8">
            Chemical, Industrial & General{" "}
            <span className="text-blue-600">
              Freight Transportation
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto mb-10">
            Tell us what you’re shipping, where it’s going, and what the pickup requires. We’ll help you find the right equipment and coordinate the move.
          </p>

          {/* CTA Button */}
          <a
            href="/book"
            className="inline-flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-base px-8 py-5 rounded-xl shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 group"
          >
            Request a Freight Quote

            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>

        </div>

      </div>
    </section>
      </div>
      <WhyChooseUs />
      <Partners/>
      <CaseStudies />
      <ProblemSolution />
      <ContactForm />
      <Map />
    </main>
  );
}
