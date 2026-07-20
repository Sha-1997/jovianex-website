"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import { Turnstile } from "@marsidev/react-turnstile";

export default function ContactContent() {
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    EnquiryType: "",
    message: "",
  });

  const officeLocations = [
    {
      city: "Ajman",

      role: "Global Headquarters – UAE",
      address: "Ajman Free Zone, United Arab Emirates",
      phone: "+971 50 306 2031",
      email: "info@jovianex.com",
    },
    {
      city: "India",
      role: "Technical Support",
      address: "Thiruvanathapuram, Kerala, India",
      phone: "+91 99 959 699 19",
      email: "info@jovianex.com",
    },
  ];

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [captchaToken, setCaptchaToken] = useState("");


  const validateField = (name: string, value: string) => {
    let error = "";
    if (name === "fullName" && !value.trim()) {
      error = "Please enter your full name.";
    } else if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value.trim()) {
        error = "Please enter a valid email address.";
      } else if (!emailRegex.test(value)) {
        error = "Please enter a valid email address.";
      }
    } else if (name === "phone" && !value.trim()) {
      error = "Mobile number is required.";
    } else if (name === "EnquiryType" && !value) {
      error = "Please select an enquiry subject.";
    } else if (name === "message") {
      if (!value.trim()) {
        error = "This field cannot be empty.";
      } else if (value.trim().length < 10) {
        error = "Message must be at least 10 characters.";
      }
    }
    return error;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};

    Object.keys(formData).forEach((key) => {
      if (key !== "companyName") {
        const error = validateField(
          key,
          formData[key as keyof typeof formData],
        );

        if (error) {
          newErrors[key] = error;
        }
      }
    });

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    try {
      setIsSubmitting(true);
      setSubmitError("");

      const response = await fetch("/api/contact", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          ...formData,
          captchaToken,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error);
      }
      setContactSubmitted(true);
      setFormData({
        fullName: "",
        companyName: "",
        email: "",
        phone: "",
        EnquiryType: "",
        message: "",
      });
    } catch (error) {
      if (error instanceof Error) {
        setSubmitError(error.message);
      } else {
        setSubmitError("Unable to send enquiry. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative isolate py-20 px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background decoration */}
      <div className="absolute top-0 right-1/4 h-87.5 w-87.5 rounded-full bg-blue-400/5 dark:bg-brand-blue/5 blur-[80px] pointer-events-none" />

      {/* Header */}
      <motion.div
        className="text-center max-w-3xl mx-auto mb-20"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-x-2 rounded-full px-3.5 py-1 uppercase text-xs font-semibold leading-6 text-brand-blue dark:text-brand-sky bg-brand-blue/5 border border-brand-blue/10 mb-8 dark:bg-brand-sky/5 dark:border-brand-sky/10">
          <span className="h-2.5 w-2.5 rounded-full bg-current shrink-0"></span>
          Connect With Us
        </div>
        <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-navy-900 dark:text-white">
          Contact <span className="reveal-text">Global Operations</span>
        </h1>
        <p className="mt-6 text-base sm:text-lg text-navy-600 dark:text-navy-400 leading-relaxed">
          Partner with us, explore system specifications, or speak with our
          engineering squads. Choose a regional office or complete the enquiry
          form.
        </p>
      </motion.div>

      {/* Grid: Form and Locations */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
        {/* Left Form */}
        <div className="lg:col-span-7">
          <div className="glass-card rounded-3xl p-8 sm:p-10 border border-navy-200 dark:border-navy-800 bg-white/50 dark:bg-navy-900/40">
            {contactSubmitted ? (
              <div className="text-center py-16 space-y-4">
                <div className="mx-auto h-12 w-12 rounded-full bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-brand-blue dark:text-brand-sky" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 dark:text-white">
                  Corporate Enquiry Logged
                </h3>
                <p className="text-sm text-navy-500 max-w-sm mx-auto leading-relaxed">
                  Thank you. An engineering representative or accounts executive
                  will review your enquiry and get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <h3 className="text-lg font-bold text-navy-900 dark:text-white flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-brand-blue dark:text-brand-sky" />
                  Corporate Enquiry Form
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-2xs font-bold text-navy-500 uppercase">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={`form-input-standard ${errors.fullName ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
                    />
                    {errors.fullName && (
                      <p className="text-3xs text-red-500 font-semibold mt-1">
                        {errors.fullName}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1">
                    <label className="text-2xs font-bold text-navy-500 uppercase">
                      Company Name (Optional)
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="e.g. Acme Corp"
                      className="form-input-standard"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-2xs font-bold text-navy-500 uppercase">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@company.com"
                      className={`form-input-standard ${errors.email ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
                    />
                    {errors.email && (
                      <p className="text-3xs text-red-500 font-semibold mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1">
                    <label className="text-2xs font-bold text-navy-500 uppercase">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+971 50 000 0000"
                      className={`form-input-standard ${errors.phone ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
                    />
                    {errors.phone && (
                      <p className="text-3xs text-red-500 font-semibold mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-2xs font-bold text-navy-500 uppercase">
                    Enquiry Type *
                  </label>
                  <select
                    name="EnquiryType"
                    value={formData.EnquiryType}
                    onChange={handleChange}
                    className={`form-input-standard cursor-pointer py-0 ${errors.EnquiryType ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
                  >
                    <option value="" disabled className="text-navy-550">
                      Select Enquiry Subject
                    </option>
                    <option
                      value="General"
                      className="bg-white dark:bg-navy-950 text-navy-900 dark:text-white"
                    >
                      General Enquiry
                    </option>
                    <option
                      value="Business"
                      className="bg-white dark:bg-navy-950 text-navy-900 dark:text-white"
                    >
                      Business Enquiry
                    </option>
                    <option
                      value="Partnership"
                      className="bg-white dark:bg-navy-950 text-navy-900 dark:text-white"
                    >
                      Partnership
                    </option>
                    <option
                      value="Enterprise"
                      className="bg-white dark:bg-navy-950 text-navy-900 dark:text-white"
                    >
                      Enterprise Solutions
                    </option>
                    <option
                      value="Careers"
                      className="bg-white dark:bg-navy-950 text-navy-900 dark:text-white"
                    >
                      Careers
                    </option>
                    <option
                      value="Support"
                      className="bg-white dark:bg-navy-950 text-navy-900 dark:text-white"
                    >
                      Technical Support
                    </option>
                    <option
                      value="Other"
                      className="bg-white dark:bg-navy-950 text-navy-900 dark:text-white"
                    >
                      Other
                    </option>
                  </select>
                  {errors.EnquiryType && (
                    <p className="text-3xs text-red-500 font-semibold mt-1">
                      {errors.EnquiryType}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="text-2xs font-bold text-navy-500 uppercase">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="How can we help your business?"
                    className={`form-input-standard h-auto py-2.5 resize-none ${errors.message ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
                  ></textarea>
                  {errors.message && (
                    <p className="text-3xs text-red-500 font-semibold mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>

                               {submitError && (
                  <p
                    role="alert"
                    className="text-sm text-red-500 font-semibold mt-2"
                  >
                    {submitError}
                  </p>
                )}
                <div className="w-full overflow-hidden">
                  <Turnstile
                    siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                    onSuccess={(token) => {
                      setCaptchaToken(token);
                    }}
                    onExpire={() => {
                      setCaptchaToken("");
                    }}
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting || !captchaToken}
                  className="btn-primary-standard btn-md w-full disabled:opacity-50"
                >
                  {isSubmitting
                    ? "Sending..."
                    : !captchaToken
                      ? "Verify Captcha"
                      : "Send Enquiry"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right Info */}
        <div className="lg:col-span-5 space-y-8">
          <h2 className="text-2xl font-bold text-navy-900 dark:text-white">
            Our Offices & Technical Support
          </h2>
          <div className="space-y-6">
            {officeLocations.map((office) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="group rounded-2xl bg-white dark:bg-navy-900 border border-navy-200 dark:border-navy-850 p-6 flex flex-col justify-between hover:shadow-md transition-all"
              >
                <div>
                  <span className="text-2xs font-semibold text-brand-blue dark:text-brand-sky uppercase tracking-wider">
                    {office.role}
                  </span>

                  <h3 className="text-base font-bold text-navy-900 dark:text-white mt-1 mb-3">
                    {office.city} Office
                  </h3>
                  <div className="space-y-2 text-xs text-navy-600 dark:text-navy-455">
                    <p className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-navy-400 shrink-0 mt-0.5" />
                      <span>{office.address}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-navy-400 shrink-0" />
                      <span>{office.phone}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-navy-400 shrink-0" />
                      <span>{office.email}</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Map Placeholder Section */}
      <section className="glass-card rounded-3xl p-8 border border-navy-200 dark:border-navy-800 bg-navy-50/10 dark:bg-navy-900/5 overflow-hidden">
        <h3 className="text-base font-bold text-navy-900 dark:text-white mb-6 flex items-center gap-2">
          <Building2 className="h-5 w-5 text-brand-blue dark:text-brand-sky" />
          Global Office Location
        </h3>

        <div className="h-64 sm:h-80 w-full relative rounded-2xl overflow-hidden bg-white dark:bg-navy-900 border border-navy-200 dark:border-navy-800">
          <iframe
            className="w-full h-full"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28831.068752974046!2d55.44107224649546!3d25.40870682948102!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5828a03bc563%3A0x9e11214ae75b0bf2!2sFree%20Zone%20-%20Ajman!5e0!3m2!1sen!2sae!4v1784125018011!5m2!1sen!2sae"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            title="JovianeX Global Office Location"
          />
        </div>
      </section>
    </div>
  );
}
