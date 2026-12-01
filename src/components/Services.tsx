import { motion } from "motion/react";
import { Package, Truck, FileText, CreditCard, ShieldCheck, Zap } from "lucide-react";
import { cn } from "@/src/lib/utils";

const services = [
  {
    title: "Full Truckload (FTL)",
    description: "Dedicated capacity for your largest shipments with direct, point-to-point delivery across the continental USA.",
    icon: Truck,
    color: "bg-blue-600",
  },
  {
    title: "Bulk Liquid & Chemical Tanker",
    description: "anker transportation for bulk liquids, with equipment matched to the product and facility requirements.",
    icon: Package,
    color: "bg-blue-500",
  },
  {
    title: "Packaged Chemicals & Hazmat",
    description: "Full truckload and LTL transportation for chemicals shipped in drums, totes, and other packaging.",
    icon: FileText,
    color: "bg-blue-400",
  },
  {
    title: "Less Than Truckload",
    description: "Pickup and delivery for palletized freight in that load or commodity takes up part of a trailer.",
    icon: CreditCard,
    color: "bg-blue-700",
  },
  {
    title: "Refrigerated Freight",
    description: "Temperature-controlled transportation for food, beverages, and other temperature-sensitive freight.",
    icon: Zap,
    color: "bg-blue-800",
  },
  {
    title: "Port Drayage & ISO Tanks",
    description: "Port pickups, inland delivery, and container returns for any ocean containers and ISO tanks.",
    icon: ShieldCheck,
    color: "bg-blue-900",
  },
  {
    title: "Oversized & Heavy Haul",
    description: "Open-deck transportation for over-dimensional equipment, machinery, and industrial freight.",
    icon: Package,
    color: "bg-blue-800",
  },
  {
    title: "Sprinter Van & Box Truck",
    description: "Dedicated transportation for smaller shipments, palletized freight, and time-sensitive parts",
    icon: Truck,
    color: "bg-blue-900",
  },
];

export default function Services() {
  return (
    <section className="py-24 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-black text-black mb-6">Comprehensive Logistics Solutions</h3>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We offer a wide range of services tailored to meet the unique demands of modern supply chains.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-3xl border border-gray-100 bg-gray-50 hover:bg-black hover:text-white transition-all duration-500 hover:shadow-2xl hover:shadow-blue-600/10"
            >
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3", service.color)}>
                <service.icon className="h-7 w-7 text-white" />
              </div>
              <h4 className="text-xl font-bold mb-4">{service.title}</h4>
              <p className="text-gray-500 group-hover:text-gray-400 leading-relaxed">
                {service.description}
              </p>
              <div className="mt-8 flex items-center text-blue-600 font-bold text-sm group-hover:text-blue-400">
                <span>Learn More</span>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <Truck className="ml-2 h-4 w-4" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
