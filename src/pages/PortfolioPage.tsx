
import { motion } from "motion/react";
import PerformanceGraphs from "@/src/components/PerformanceGraphs";

const portfolioItems = [
  {
    id: 1,
    title: "Chemical Freight",
    image: "/images/portfolio/cf.png",
    alt: "Chemical shipment being prepared for pickup",
    caption:
      "Johnson Freight coordinated a Class 3 chemical shipment and the return move.",
  },
  {
    id: 2,
    title: "Port Drayage & ISO Tanks",
    image: "/images/portfolio/dry.png",
    alt: "ISO tank mounted on a chassis in a container yard",
    caption:
      "Port pickups, inland delivery, and equipment returns for containers and ISO tanks.",
  },
  {
    id: 3,
    title: "Refrigerated Freight",
    image: "/images/portfolio/ref.png",
    alt: "Refrigerated trailer backed into a loading dock with refrigeration unit visible",
    caption:
      "Refrigerated transportation for temperature-sensitive freight.",
  },
];

export default function PortfolioPage() {
  return (
    <main className="pt-20">
      {/* Page Header */}
      <section className="bg-black py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80')",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-white mb-6"
          >
            Our Work
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            A closer look at the freight solutions we coordinate across
            chemical, industrial, port, and specialized transportation.
          </motion.p>
        </div>
      </section>

      <PerformanceGraphs/>

      {/* Portfolio Entries */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="p-7">
                  <div className="w-10 h-1 bg-blue-600 mb-5 rounded-full" />

                  <h2 className="text-xl font-bold text-gray-900 mb-3">
                    {item.title}
                  </h2>

                  <p className="text-gray-600 leading-relaxed text-sm">
                    {item.caption}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
