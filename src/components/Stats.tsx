{/*import { motion } from "motion/react";
import { CheckCircle2, ShieldCheck, Zap } from "lucide-react";

export default function Stats() {
  const stats = [
    { label: "On-Time Delivery", value: "99%", icon: CheckCircle2 },
    { label: "Active Carriers", value: "500+", icon: Zap },
    { label: "Live Support", value: "24/7", icon: ShieldCheck },
  ];

  return (
    <section className="bg-white py-12 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-center space-x-4 p-6 rounded-2xl bg-gray-50 border border-gray-100"
            >
              <div className="bg-blue-600 p-3 rounded-xl">
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-3xl font-black text-black">{stat.value}</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
*/}

import { motion } from "motion/react";
import { CheckCircle2, ShieldCheck, Zap } from "lucide-react";

export default function Stats() {
  const stats = [
    { label: "Shipment Tracking", value: "100%", icon: CheckCircle2 },
    { label: "Direct Communication", value: "500+", icon: Zap },
    { label: "Carrier Vetting", value: "24/7", icon: ShieldCheck },
  ];

  return (
    <section className="bg-white py-12 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-center space-x-4 p-6 rounded-2xl bg-gray-50 border border-gray-100"
            >
              <div className="bg-blue-600 p-3 rounded-xl">
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-xs text-black-500 uppercase tracking-widest font-bold">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
