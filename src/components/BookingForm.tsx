import { useForm } from "react-hook-form";
import React from "react";
import { Truck, MapPin, Calendar, Package, ArrowRight, Info } from "lucide-react";
import { motion } from "motion/react";

export default function BookingForm() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();

  const onSubmit = (data: any) => {
    console.log(data);
    alert("Booking request received! Our dispatch team will contact you shortly with a quote.");
  };

  return (
    <section className="py-24 bg-white min-h-screen pt-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Fast & Reliable</h2>
          <h3 className="text-4xl font-black text-black mb-6">Book Your Shipment</h3>
          <p className="text-gray-600">Fill out the form below to request a quote and schedule your freight.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-50 p-8 md:p-12 rounded-3xl border border-gray-200 shadow-xl"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* Route Info */}
            <div className="space-y-6">
              <div className="flex items-center space-x-2 text-blue-600">
                <MapPin className="h-5 w-5" />
                <h4 className="font-bold uppercase tracking-widest text-sm">Route Information</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Pickup Location</label>
                  <input {...register("pickup", { required: true })} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" placeholder="City, State or Zip" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Delivery Location</label>
                  <input {...register("delivery", { required: true })} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" placeholder="City, State or Zip" />
                </div>
              </div>
            </div>

            {/* Cargo Info */}
            <div className="space-y-6 pt-8 border-t border-gray-200">
              <div className="flex items-center space-x-2 text-blue-600">
                <Package className="h-5 w-5" />
                <h4 className="font-bold uppercase tracking-widest text-sm">Cargo Details</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Equipment Type</label>
                  <select {...register("equipment")} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Dry Van</option>
                    <option>Reefer</option>
                    <option>Flatbed</option>
                    <option>Step Deck</option>
                    <option>Box Truck</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Weight (lbs)</label>
                  <input {...register("weight")} type="number" className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. 40000" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Pickup Date</label>
                  <input {...register("date")} type="date" className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-6 pt-8 border-t border-gray-200">
              <div className="flex items-center space-x-2 text-blue-600">
                <Info className="h-5 w-5" />
                <h4 className="font-bold uppercase tracking-widest text-sm">Contact Information</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Company Name</label>
                  <input {...register("companyName")} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" placeholder="Your Company" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Phone Number</label>
                  <input {...register("phone")} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" placeholder="(000) 000-0000" />
                </div>
              </div>
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-black hover:bg-gray-900 text-white font-bold py-5 rounded-2xl shadow-2xl transition-all flex items-center justify-center space-x-3 group"
            >
              <span>Submit Booking Request</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
            </button>
          </form>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
            <h5 className="font-bold text-blue-900 mb-2">Instant Quotes</h5>
            <p className="text-sm text-blue-700">Get pricing in minutes after submission.</p>
          </div>
          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
            <h5 className="font-bold text-blue-900 mb-2">Vetted Carriers</h5>
            <p className="text-sm text-blue-700">Only top-rated carriers handle your cargo.</p>
          </div>
          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
            <h5 className="font-bold text-blue-900 mb-2">Full Visibility</h5>
            <p className="text-sm text-blue-700">Track your load from pickup to delivery.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
