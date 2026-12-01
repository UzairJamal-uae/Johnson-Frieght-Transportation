import WhyChooseUs from "@/src/components/WhyChooseUs";
import Stats from "@/src/components/Stats";
import { motion } from "motion/react";
import About from "@/src/components/About";
import Partners from "@/src/components/Partners";

export default function AboutPage() {
  return (
    <main className="pt-20">
      <section className="bg-black py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80')] bg-cover bg-center" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-white mb-6"
          >
            Johnson Freight Transportation
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            With over 15+ years of dedicated service, Johnson Freight Transportation LLC has evolved from a local vision to a nationwide logistics powerhouse.
          </motion.p>
        </div>
      </section>

      <Stats />

      <About />

      <WhyChooseUs />

      <Partners/>

    </main>
  );
}
