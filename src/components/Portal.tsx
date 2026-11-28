import { motion } from "motion/react";
import { Lock, ArrowRight, ShieldCheck, UserCheck } from "lucide-react";

interface PortalProps {
  type: "Shipper" | "Carrier";
}

export default function Portal({ type }: PortalProps) {
  return (
    <section className="min-h-screen flex items-center justify-center bg-black pt-20">
      <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-400 text-xs font-bold uppercase tracking-widest">
            <Lock className="h-3 w-3" />
            <span>Secure Access</span>
          </div>
          <h2 className="text-5xl font-black text-white">
            {type} <br />
            <span className="text-blue-600">Portal.</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Manage your shipments, documents, and payments in one centralized dashboard. 
            Experience the power of Johnson Freight's digital ecosystem.
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-4 text-white">
              <div className="bg-blue-600/20 p-2 rounded-lg">
                <ShieldCheck className="h-5 w-5 text-blue-500" />
              </div>
              <span className="font-medium">Bank-grade security encryption</span>
            </div>
            <div className="flex items-center space-x-4 text-white">
              <div className="bg-blue-600/20 p-2 rounded-lg">
                <UserCheck className="h-5 w-5 text-blue-500" />
              </div>
              <span className="font-medium">Dedicated support manager</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-10 rounded-3xl shadow-2xl"
        >
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-black mb-2">Welcome Back</h3>
            <p className="text-gray-500 text-sm">Please enter your credentials to access the {type.toLowerCase()} portal.</p>
          </div>

          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Email Address</label>
              <input 
                type="email" 
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="name@company.com"
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Password</label>
                <a href="#" className="text-xs text-blue-600 font-bold hover:underline">Forgot?</a>
              </div>
              <input 
                type="password" 
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="••••••••"
              />
            </div>

            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center space-x-2">
              <span>Login to Portal</span>
              <ArrowRight className="h-5 w-5" />
            </button>

            <div className="text-center pt-4">
              <p className="text-sm text-gray-500">
                Don't have an account? <br />
                <a href="#" className="text-blue-600 font-bold hover:underline">Apply for Onboarding</a>
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
