{/*import { useForm } from "react-hook-form";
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
            {/*<div className="space-y-6">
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
           {/* <div className="space-y-6 pt-8 border-t border-gray-200">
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
            {/*<div className="space-y-6 pt-8 border-t border-gray-200">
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
*/}



import { useForm } from "react-hook-form";
import { useState } from "react";
import {
  MapPin,
  Package,
  ArrowRight,
  Info,
  Truck,
  FileText,
} from "lucide-react";
import { motion } from "motion/react";

type BookingFormData = {
  pickup: string;
  delivery: string;
  serviceNeeded: string;
  equipment: string;
  commodity: string;
  weight: string;
  date: string;
  hazmat: string;
  cargoType: string[];
  contactName: string;
  companyName: string;
  email: string;
  phone: string;
  shipmentDetails: string;
};

export default function BookingForm() {
  const [submitStatus, setSubmitStatus] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, errors },
  } = useForm<BookingFormData>({
    defaultValues: {
      cargoType: [],
    },
  });

  const onSubmit = async (data: BookingFormData) => {
    setSubmitStatus("");

    try {
      const formData = new URLSearchParams();

      formData.append("form-name", "quote-request");
      formData.append("pickup", data.pickup);
      formData.append("delivery", data.delivery);
      formData.append("serviceNeeded", data.serviceNeeded);
      formData.append("equipment", data.equipment);
      formData.append("commodity", data.commodity);
      formData.append("weight", data.weight || "");
      formData.append("date", data.date || "");
      formData.append("hazmat", data.hazmat);

      (data.cargoType || []).forEach((type) => {
        formData.append("cargoType", type);
      });

      formData.append("contactName", data.contactName);
      formData.append("companyName", data.companyName || "");
      formData.append("email", data.email);
      formData.append("phone", data.phone);
      formData.append("shipmentDetails", data.shipmentDetails || "");

      const response = await fetch("/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
      });

      if (!response.ok) {
        throw new Error("Quote form submission failed");
      }

      setSubmitStatus("success");
      reset();

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

    } catch (error) {
      console.error("Quote form error:", error);
      setSubmitStatus("error");
    }
  };

  const inputClass =
    "w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all";

  const labelClass =
    "text-xs font-bold text-gray-500 uppercase tracking-wider";

  return (
    <section className="py-24 bg-white min-h-screen pt-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">
            Fast & Reliable
          </h2>

          <h3 className="text-4xl font-black text-black mb-6">
            Request a Freight Quote
          </h3>

          <p className="text-gray-600">
            Tell us about your shipment and our team will get
            back to you with a freight quote.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-50 p-6 md:p-12 rounded-3xl border border-gray-200 shadow-xl"
        >

          <form
            name="quote-request"
            method="POST"
            data-netlify="true"
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-8"
          >

            <input
              type="hidden"
              name="form-name"
              value="quote-request"
            />

            {submitStatus === "success" && (
              <div className="bg-green-50 border border-green-200 text-green-700 p-5 rounded-xl">
                <h4 className="font-bold mb-1">
                  Quote Request Submitted Successfully!
                </h4>
                <p className="text-sm">
                  Thank you! Our team will review your shipment details
                  and contact you shortly.
                </p>
              </div>
            )}

            {submitStatus === "error" && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-5 rounded-xl">
                <h4 className="font-bold mb-1">
                  Submission Failed
                </h4>
                <p className="text-sm">
                  Sorry! Your quote request could not be submitted.
                  Please try again.
                </p>
              </div>
            )}

            {/* Route Information */}
            <div className="space-y-6">
              <div className="flex items-center space-x-2 text-blue-600">
                <MapPin className="h-5 w-5" />
                <h4 className="font-bold uppercase tracking-widest text-sm">
                  Route Information
                </h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className={labelClass}>Pickup Location *</label>
                  <input
                    {...register("pickup", { required: "Pickup location is required" })}
                    className={inputClass}
                    placeholder="City, State or Zip"
                  />
                  {errors.pickup && <p className="text-red-500 text-sm">{errors.pickup.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className={labelClass}>Delivery Location *</label>
                  <input
                    {...register("delivery", { required: "Delivery location is required" })}
                    className={inputClass}
                    placeholder="City, State or Zip"
                  />
                  {errors.delivery && <p className="text-red-500 text-sm">{errors.delivery.message}</p>}
                </div>
              </div>
            </div>

            {/* Service Information */}
            <div className="space-y-6 pt-8 border-t border-gray-200">
              <div className="flex items-center space-x-2 text-blue-600">
                <Truck className="h-5 w-5" />
                <h4 className="font-bold uppercase tracking-widest text-sm">
                  Service Information
                </h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className={labelClass}>Service Needed *</label>
                  <select
                    {...register("serviceNeeded", { required: "Please select a service" })}
                    className={inputClass}
                  >
                    <option value="">Select Service</option>
                    <option value="Full Truckload">Full Truckload</option>
                    <option value="LTL">LTL</option>
                    <option value="Port Drayage">Port Drayage</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.serviceNeeded && <p className="text-red-500 text-sm">{errors.serviceNeeded.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className={labelClass}>Equipment Type *</label>
                  <select
                    {...register("equipment", { required: "Please select equipment type" })}
                    className={inputClass}
                  >
                    <option value="">Select Equipment Type</option>
                    <option value="Dry Van">Dry Van</option>
                    <option value="Reefer">Reefer</option>
                    <option value="Flatbed">Flatbed</option>
                    <option value="Step Deck">Step Deck</option>
                    <option value="Box Truck">Box Truck</option>
                    <option value="Sprinter Van">Sprinter Van</option>
                    <option value="Bulk Liquid Tanker">Bulk Liquid Tanker</option>
                    <option value="ISO Tank">ISO Tank</option>
                    <option value="Container Chassis">Container Chassis</option>
                    <option value="Other / Unsure">Other / Unsure</option>
                  </select>
                  {errors.equipment && <p className="text-red-500 text-sm">{errors.equipment.message}</p>}
                </div>
              </div>
            </div>

            {/* Cargo Details */}
            <div className="space-y-6 pt-8 border-t border-gray-200">
              <div className="flex items-center space-x-2 text-blue-600">
                <Package className="h-5 w-5" />
                <h4 className="font-bold uppercase tracking-widest text-sm">
                  Cargo Details
                </h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className={labelClass}>Commodity *</label>
                  <input
                    {...register("commodity", { required: "Commodity is required" })}
                    className={inputClass}
                    placeholder="What are you shipping?"
                  />
                  {errors.commodity && <p className="text-red-500 text-sm">{errors.commodity.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className={labelClass}>Weight (lbs)</label>
                  <input
                    {...register("weight")}
                    type="number"
                    min="0"
                    className={inputClass}
                    placeholder="e.g. 40000"
                  />
                </div>

                <div className="space-y-2">
                  <label className={labelClass}>Pickup Date</label>
                  <input
                    {...register("date")}
                    type="date"
                    className={inputClass}
                  />
                </div>

                <div className="space-y-2">
                  <label className={labelClass}>Hazmat Shipment? *</label>
                  <select
                    {...register("hazmat", { required: "Please select Yes or No" })}
                    className={inputClass}
                  >
                    <option value="">Select Yes or No</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                  {errors.hazmat && <p className="text-red-500 text-sm">{errors.hazmat.message}</p>}
                </div>
              </div>

              <div className="space-y-3">
                <label className={labelClass}>Cargo Type</label>
                <p className="text-sm text-gray-500">Select all that apply.</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-3 cursor-pointer hover:border-blue-400 transition-all">
                    <input
                      type="checkbox"
                      value="Tanker"
                      {...register("cargoType")}
                      className="h-4 w-4 accent-blue-600"
                    />
                    <span className="text-sm font-semibold text-gray-700">Tanker</span>
                  </label>

                  <label className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-3 cursor-pointer hover:border-blue-400 transition-all">
                    <input
                      type="checkbox"
                      value="Hazmat"
                      {...register("cargoType")}
                      className="h-4 w-4 accent-blue-600"
                    />
                    <span className="text-sm font-semibold text-gray-700">Hazmat</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-6 pt-8 border-t border-gray-200">
              <div className="flex items-center space-x-2 text-blue-600">
                <Info className="h-5 w-5" />
                <h4 className="font-bold uppercase tracking-widest text-sm">
                  Contact Information
                </h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className={labelClass}>Contact Name *</label>
                  <input
                    {...register("contactName", { required: "Contact name is required" })}
                    className={inputClass}
                    placeholder="Your Full Name"
                  />
                  {errors.contactName && <p className="text-red-500 text-sm">{errors.contactName.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className={labelClass}>Company Name</label>
                  <input
                    {...register("companyName")}
                    className={inputClass}
                    placeholder="Your Company"
                  />
                </div>

                <div className="space-y-2">
                  <label className={labelClass}>Email Address *</label>
                  <input
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^\S+@\S+\.\S+$/,
                        message: "Please enter a valid email",
                      },
                    })}
                    type="email"
                    className={inputClass}
                    placeholder="you@company.com"
                  />
                  {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className={labelClass}>Phone Number *</label>
                  <input
                    {...register("phone", { required: "Phone number is required" })}
                    type="tel"
                    className={inputClass}
                    placeholder="(000) 000-0000"
                  />
                  {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
                </div>
              </div>
            </div>

            {/* Shipment Details */}
            <div className="space-y-6 pt-8 border-t border-gray-200">
              <div className="flex items-center space-x-2 text-blue-600">
                <FileText className="h-5 w-5" />
                <h4 className="font-bold uppercase tracking-widest text-sm">
                  Message / Shipment Details
                </h4>
              </div>

              <div className="space-y-2">
                <label className={labelClass}>Additional Information</label>
                <textarea
                  {...register("shipmentDetails")}
                  rows={5}
                  className={`${inputClass} resize-y`}
                  placeholder="Tell us what you're shipping, special pickup or delivery requirements, handling instructions, or any other details we should know..."
                />
                <p className="text-xs text-gray-400">
                  Include any special instructions that will help our team understand your shipment requirements.
                </p>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-black hover:bg-gray-900 text-white font-bold py-5 rounded-2xl shadow-2xl transition-all flex items-center justify-center space-x-3 group disabled:opacity-60"
            >
              <span>
                {isSubmitting ? "Submitting Request..." : "Submit Quote Request"}
              </span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
            </button>

            <p className="text-center text-xs text-gray-400">
              Our team will review your shipment details and get in touch with you shortly.
            </p>

          </form>
        </motion.div>

        {/* Benefits */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
            <h5 className="font-bold text-blue-900 mb-2">Fast Quote Response</h5>
            <p className="text-sm text-blue-700">
              Get a response from our team after submitting your request.
            </p>
          </div>

          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
            <h5 className="font-bold text-blue-900 mb-2">Specialized Freight</h5>
            <p className="text-sm text-blue-700">
              Support for chemical, hazmat, tanker, and specialized shipments.
            </p>
          </div>

          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
            <h5 className="font-bold text-blue-900 mb-2">Reliable Coordination</h5>
            <p className="text-sm text-blue-700">
              Clear communication and shipment coordination from pickup to delivery.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

