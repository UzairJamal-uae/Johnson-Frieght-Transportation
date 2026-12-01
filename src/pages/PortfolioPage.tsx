import CaseStudies from "@/src/components/CaseStudies";
import PerformanceGraphs from "@/src/components/PerformanceGraphs";
import { motion } from "motion/react";
import Partners from "@/src/components/Partners";

export default function PortfolioPage() {
  return (
    <main className="pt-20">
      <section className="bg-black py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80')] bg-cover bg-center" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-white mb-6"
          >
            Our Portfolio
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            A track record of reliability and excellence in nationwide freight management.
          </motion.p>
        </div>
      </section>

      <PerformanceGraphs />
      <Partners/>
      <CaseStudies />

      
<section className="py-24 bg-gray-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    {/* Section Heading */}
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-black text-black mb-6">
        Freight We Handle
      </h2>

      <p className="text-gray-600 max-w-2xl mx-auto">
        Specialized transportation solutions for chemical,
        industrial, and general freight requirements across
        North America.
      </p>
    </div>

    {/* Freight Categories */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

      {[
        {
          label: "Bulk Liquid & Tanker",
          description: "Specialized bulk liquid transportation and tanker freight solutions.",
          icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"
              viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 7h18v10H3z" />
              <path d="M6 7V5h12v2" />
              <path d="M7 17v2m10-2v2" />
              <circle cx="7" cy="19" r="1" />
              <circle cx="17" cy="19" r="1" />
              <path d="M12 9v5m-2-2h4" />
            </svg>
          ),
        },
        {
          label: "Packaged Chemicals & Hazmat",
          description: "Coordinated transportation for packaged chemicals and hazardous materials.",
          icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"
              viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 2h4" />
              <path d="M11 2v7l-5.5 9.5A2.3 2.3 0 0 0 7.5 22h9a2.3 2.3 0 0 0 2-3.5L13 9V2" />
              <path d="M8.5 16h7" />
              <path d="m12 12 1.5 2.5h-3z" />
            </svg>
          ),
        },
        {
          label: "Port Drayage & ISO Tanks",
          description: "Port transportation, container movements, and ISO tank logistics.",
          icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"
              viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 17h20" />
              <path d="M4 17V7h16v10" />
              <path d="M8 7v10m8-10v10" />
              <path d="M2 21h20" />
              <path d="M6 4h12" />
            </svg>
          ),
        },
        {
          label: "Truckload & LTL",
          description: "Flexible full truckload and less-than-truckload shipping solutions.",
          icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"
              viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 7h13v11H2z" />
              <path d="M15 11h4l3 3v4h-7z" />
              <circle cx="7" cy="18" r="2" />
              <circle cx="18" cy="18" r="2" />
              <path d="M5 11h7m-7 3h7" />
            </svg>
          ),
        },
      ].map((service, i) => (
        <div
          key={i}
          className="group text-center p-8 bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-blue-200 transition-all duration-300"
        >
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
            {service.icon}
          </div>

          <h3 className="text-lg font-black text-gray-900 mb-3 leading-snug">
            {service.label}
          </h3>

          <p className="text-sm text-gray-500 leading-relaxed">
            {service.description}
          </p>
        </div>
      ))}

    </div>
  </div>
</section>

    </main>
  );
}
