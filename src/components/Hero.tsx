import { motion } from "motion/react";
import { ArrowRight, Shield, Clock, Globe, BarChart3, Users } from "lucide-react";
import { Link } from "react-router-dom";
import bg from "../assets/bg.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-40 pb-32 bg-black">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-85" style={{ backgroundImage: `url(${bg})` }} />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent lg:bg-gradient-to-r lg:from-black lg:via-black/60 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black" />
        
        {/* Glow effects */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-900/20 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div className="inline-flex items-center space-x-3 px-5 py-2.5 rounded-full bg-blue-600/20 border border-blue-600/30 text-blue-400 text-sm font-black uppercase tracking-[0.2em] shadow-lg shadow-blue-600/10">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
              <span>15+ Years of Excellence</span>
            </div>
            
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.05] tracking-tight">
              Logistics <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600">
                Simplified.
              </span>
            </h1>
            
            <p className="text-lg text-gray-300 max-w-xl leading-relaxed font-medium">
              Johnson Freight Transportation LLC is your trusted partner for seamless logistics. 
              We deliver reliability across every mile with precision, care, and industry-leading expertise.
            </p>
          </div>

          <div className="flex flex-wrap gap-6">
            <Link
              to="/book"
              className="group bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-2xl font-black text-lg flex items-center space-x-4 transition-all transform hover:scale-[1.03] active:scale-95 shadow-[0_25px_60px_-15px_rgba(37,99,235,0.4)]"
            >
              <span>Get a Quote Now</span>
              <ArrowRight className="h-6 w-6 group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          
          </motion.div>
        </div>
      </div>
    </section>
  );
}
