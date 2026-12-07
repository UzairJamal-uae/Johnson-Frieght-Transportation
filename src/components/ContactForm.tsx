
import { useForm } from "react-hook-form";
import React, { useState } from "react";
import { Send, Phone, Mail, Clock } from "lucide-react";
import { motion } from "motion/react";

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function ContactForm() {
  const [submitStatus, setSubmitStatus] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus("");

    try {
      const formData = new URLSearchParams({
        "form-name": "contact",
        name: data.name,
        email: data.email,
        subject: data.subject,
        message: data.message
      });

      const response = await fetch("/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: formData.toString()
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setSubmitStatus("success");
      reset();

    } catch (error) {
      console.error("Contact form error:", error);
      setSubmitStatus("error");
    }
  };

  const company = {
    phone: "(833) 970-6211",
    email: "devantej@johnsonfreighttransportation.com",
    hours: "Mon - Fri: 8:00 AM - 6:00 PM EST"
  };

  return (
    <section className="py-24 bg-gray-50" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Info */}
          <div className="space-y-12">
            <div>
              <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">
                Get In Touch
              </h2>

              <h3 className="text-4xl md:text-5xl font-black text-black mb-6">
                Let's Discuss Your Logistics Needs
              </h3>

              <p className="text-gray-600 text-lg leading-relaxed">
                Whether you're a shipper looking for capacity or a carrier looking for loads,
                our team is ready to provide the support you need.
              </p>
            </div>

            <div className="space-y-8">

              <div className="flex items-start space-x-4">
                <div className="bg-blue-600 p-3 rounded-xl">
                  <Phone className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">
                    Call Us
                  </p>
                  <p className="text-xl font-bold">{company.phone}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-blue-600 p-3 rounded-xl">
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">
                    Email Us
                  </p>
                  <p className="text-xl font-bold">{company.email}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-blue-600 p-3 rounded-xl">
                  <Clock className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">
                    Business Hours
                  </p>
                  <p className="text-xl font-bold">{company.hours}</p>
                </div>
              </div>

            </div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-100"
          >

            <form
              name="contact"
              method="POST"
              data-netlify="true"
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6"
            >

              <input
                type="hidden"
                name="form-name"
                value="contact"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">
                    Full Name
                  </label>

                  <input
                    {...register("name", { required: "Name is required" })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    placeholder="John Doe"
                  />

                  {errors.name && (
                    <p className="text-red-500 text-sm">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^\S+@\S+\.\S+$/,
                        message: "Please enter a valid email"
                      }
                    })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    placeholder="john@example.com"
                  />

                  {errors.email && (
                    <p className="text-red-500 text-sm">
                      {errors.email.message}
                    </p>
                  )}
                </div>

              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">
                  Subject
                </label>

                <select
                  {...register("subject", { required: true })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Request a Quote">Request a Quote</option>
                  <option value="Carrier Onboarding">Carrier Onboarding</option>
                  <option value="Billing Question">Billing Question</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">
                  Message
                </label>

                <textarea
                  {...register("message", {
                    required: "Please enter your message"
                  })}
                  rows={5}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                  placeholder="How can we help you?"
                />

                {errors.message && (
                  <p className="text-red-500 text-sm">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {submitStatus === "success" && (
                <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl">
                  Thank you! Your message has been submitted successfully.
                </div>
              )}

              {submitStatus === "error" && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl">
                  Sorry! Your message could not be sent. Please try again.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold py-4 rounded-xl shadow-xl shadow-blue-600/20 transition-all flex items-center justify-center space-x-2"
              >
                <span>
                  {isSubmitting ? "Sending..." : "Send Message"}
                </span>
                <Send className="h-5 w-5" />
              </button>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
