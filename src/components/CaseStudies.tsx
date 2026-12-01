import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import case1 from "../assets/case1.png";
import case2 from "../assets/case2.png";

const CASE_STUDIES = [
  {
    id: 1,
    title: "Dry Van Freight",
    client: "Global Fashion Brand",
    description: "Use a dry van backed into a warehouse dock. Caption: “Palletized freight, from pickup dock to receiving door.",
    image: case1,
  },
  {
    id: 2,
    title: "Chemical Freight",
    client: "Fresh Produce Co.",
    description: "Use chemical drums or totes staged for loading. Caption: “Packaged chemicals and bulk liquid shipments.",
    image: case2,
  },
  {
    id: 3,
    title: "Steel & Pipe",
    client: "Auto Manufacturing Inc.",
    description: "Use bundled steel pipe secured on a flatbed. Caption: “Open-deck transportation for steel and pipe.",
    image: "https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&q=80",
  },
];

export default function CaseStudies() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % CASE_STUDIES.length);
  const prev = () => setCurrent((prev) => (prev - 1 + CASE_STUDIES.length) % CASE_STUDIES.length);

  return (
    <section className="py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Success Stories</h2>
            <h3 className="text-4xl md:text-5xl font-black text-white">Delivering Results for Our Clients</h3>
          </div>
          <div className="flex space-x-4">
            <button 
              onClick={prev}
              className="p-4 rounded-full border border-white/10 text-white hover:bg-blue-600 hover:border-blue-600 transition-all"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button 
              onClick={next}
              className="p-4 rounded-full border border-white/10 text-white hover:bg-blue-600 hover:border-blue-600 transition-all"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              <div className="relative rounded-3xl overflow-hidden aspect-video lg:aspect-square">
                <img 
                  src={CASE_STUDIES[current].image} 
                  alt={CASE_STUDIES[current].title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              <div className="space-y-8">
                <Quote className="h-12 w-12 text-blue-600 opacity-50" />
                <div>
                  <p className="text-blue-400 font-bold uppercase tracking-widest text-xs mb-2">Case Study #{CASE_STUDIES[current].id}</p>
                  <h4 className="text-3xl font-black text-white mb-4">{CASE_STUDIES[current].title}</h4>
                  <p className="text-xl text-gray-400 leading-relaxed italic">
                    "{CASE_STUDIES[current].description}"
                  </p>
                </div>
                
                {/*<div className="pt-8 border-t border-white/10">
                  <p className="text-sm text-gray-500 uppercase tracking-widest font-bold mb-1">Client</p>
                  <p className="text-white font-bold text-lg">{CASE_STUDIES[current].client}</p>
                </div>*/}

                <button className="text-blue-500 font-bold flex items-center space-x-2 hover:text-blue-400 transition-colors">
                  <span>Read Full Case Study</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
