"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Handshake,
  GitPullRequest,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Building,
  CheckCircle2,
} from "lucide-react";

import { Turnstile } from "@marsidev/react-turnstile";

export default function PartnersContent() {
  const [formData, setFormData] = useState({
    companyName: "",
    website: "",
    partnerType: "",
    contactName: "",
    email: "",
    details: "",
  });

  const partnerTiers = [
    {
      icon: GitPullRequest,
      title: "Technology Partnerships",
      description:
        "Collaborate through secure API integrations, cloud solutions, and software partnerships to build connected digital ecosystems.",
    },
    {
      icon: Handshake,
      title: "Strategic Business Partnerships",
      description:
        "Create growth opportunities through joint solutions, technology collaboration, and enterprise-focused partnerships.",
    },
    {
      icon: ShieldCheck,
      title: "Security & Compliance Partnerships",
      description:
        "Work together on secure technology solutions that support data protection, compliance, and trusted digital operations.",
    },
  ];
  const valueProps = [
    "Enterprise-grade API integrations for seamless digital connectivity.",
    "Strategic collaboration opportunities across technology ecosystems.",
    "Flexible sandbox environments and technical integration support.",
  ];
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [partnerSubmitted, setpartnerSubmitted] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [captchaToken, setCaptchaToken] = useState("");


  const validateField = (name: string, value: string) => {
    let error = "";
    if (name === "companyName" && !value.trim()) {
      error = "Please enter  company name.";
    } else if (name === "website" && !value.trim()) {
      error = "Please enter website";
    } else if (name === "partnerType" && !value) {
      error = "Please select an Partner Subject.";
    } else if (name === "contactName" && !value) {
      error = "Please enter contact name";
    } else if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value.trim()) {
        error = "Please enter a valid email address.";
      } else if (!emailRegex.test(value)) {
        error = "Please enter a valid email address.";
      }
    } else if (name === "details") {
      if (!value.trim()) {
        error = "This field cannot be empty.";
      } else if (value.trim().length < 10) {
        error = "Intentions must be at least 10 characters.";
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
      //if (key !== "companyName") {

      const error = validateField(key, formData[key as keyof typeof formData]);

      if (error) {
        newErrors[key] = error;
      }

      //  }
    });

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    try {
      setIsSubmitting(true);
      setSubmitError("");

      const response = await fetch("/api/partner", {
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
      setpartnerSubmitted(true);
      setFormData({
        companyName: "",
        website: "",
        partnerType: "",
        contactName: "",
        email: "",
        details: "",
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
          Collaborative Scale
        </div>
        <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-navy-900 dark:text-white">
          Strategic Alliances &{" "}
          <span className="reveal-text">Technology Partnerships</span>
        </h1>
        <p className="mt-6 text-base sm:text-lg text-navy-600 dark:text-navy-400 leading-relaxed">
          Expand your technology capabilities through connected platforms,
          integrated data systems, and scalable digital solutions designed for
          modern enterprises.
        </p>
      </motion.div>

      {/* Partners Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {partnerTiers.map((tier, index) => (
          <motion.div
            key={tier.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="group relative glass-card-standard flex flex-col justify-between"
          >
            <div>
              <div className="h-10 w-10 rounded-lg bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center justify-center mb-6">
                <tier.icon className="h-5 w-5 text-brand-blue dark:text-brand-sky" />
              </div>
              <h3 className="text-base font-bold text-navy-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-sky transition-colors mb-2">
                {tier.title}
              </h3>
              <p className="text-2xs sm:text-xs text-navy-600 dark:text-navy-400 leading-relaxed">
                {tier.description}
              </p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Value Prop & Registration Form */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left values */}
        <div className="lg:col-span-5 space-y-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
            Ecosystem <span className="reveal-text">Integration Program</span>
          </h2>
          <p className="text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
            The JovianeX Ecosystem Integration Program enables technology
            partners and organizations to connect with our digital platforms
            through secure integrations, collaboration opportunities, and
            scalable technology solutions.
          </p>
          <p className="text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
            By working together, partners can improve platform connectivity,
            streamline data exchange, and explore new opportunities across
            enterprise software, digital workflows, and intelligent technology
            ecosystems.
          </p>
          <ul className="space-y-4">
            {valueProps.map((prop, idx) => (
              <li
                key={idx}
                className="flex gap-3 text-sm text-navy-600 dark:text-navy-400"
              >
                <CheckCircle2 className="h-5 w-5 text-brand-blue dark:text-brand-sky shrink-0 mt-0.5" />
                <span className="leading-relaxed">{prop}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right form */}
        <div className="lg:col-span-7">
          <div className="glass-card rounded-3xl p-8 sm:p-10 border border-navy-200 dark:border-navy-800 bg-white/50 dark:bg-navy-900/40">
            {partnerSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="mx-auto h-12 w-12 rounded-full bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-brand-blue dark:text-brand-sky" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 dark:text-white">
                  Partnership Request Logged
                </h3>
                <p className="text-sm text-navy-500 max-w-sm mx-auto leading-relaxed">
                  Thank you. A regional alliances lead will review your
                  application and contact you within 2 business days to schedule
                  a credentials review.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-lg font-bold text-navy-900 dark:text-white flex items-center gap-2">
                  <Building className="h-5 w-5 text-brand-blue dark:text-brand-sky" />
                  Become a Strategic Partner
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Company Name */}
                  <div className="space-y-3">
                    <label className="block text-xs font-bold text-navy-700 dark:text-navy-300 uppercase mb-2">
                      Company Name
                    </label>

                    <input
                      type="text"
                      name="companyName"
                      placeholder="e.g. Acme Cloud Corp"
                      value={formData.companyName}
                      onChange={handleChange}
                      className={`form-input-standard ${
                        errors.companyName
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                          : ""
                      }`}
                    />

                    {errors.companyName && (
                      <p className="text-3xs text-red-500 font-semibold mt-1">
                        {errors.companyName}
                      </p>
                    )}
                  </div>

                  {/* Website URL */}
                  <div className="space-y-3">
                    <label className="block text-xs font-bold text-navy-700 dark:text-navy-300 uppercase mb-2">
                      Website URL
                    </label>

                    <input
                      type="url"
                      name="website"
                      placeholder="https://example.com"
                      value={formData.website}
                      onChange={handleChange}
                      className={`form-input-standard ${
                        errors.website
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                          : ""
                      }`}
                    />

                    {errors.website && (
                      <p className="text-3xs text-red-500 font-semibold mt-1">
                        {errors.website}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Contact Name */}
                  <div className="space-y-3">
                    <label className="block text-xs font-bold text-navy-700 dark:text-navy-300 uppercase mb-2">
                      Contact Name
                    </label>

                    <input
                      type="text"
                      name="contactName"
                      placeholder="Jane Doe"
                      value={formData.contactName}
                      onChange={handleChange}
                      className={`form-input-standard ${
                        errors.contactName
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                          : ""
                      }`}
                    />

                    {errors.contactName && (
                      <p className="text-3xs text-red-500 font-semibold mt-1">
                        {errors.contactName}
                      </p>
                    )}
                  </div>

                  {/* Corporate Email */}
                  <div className="space-y-3">
                    <label className="block text-xs font-bold text-navy-700 dark:text-navy-300 uppercase mb-2">
                      Corporate Email
                    </label>

                    <input
                      type="email"
                      name="email"
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className={`form-input-standard ${
                        errors.email
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                          : ""
                      }`}
                    />

                    {errors.email && (
                      <p className="text-3xs text-red-500 font-semibold mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Partnership Type */}
                <div className="space-y-3">
                  <label className="block text-xs font-bold text-navy-700 dark:text-navy-300 uppercase mb-2">
                    Partnership Type
                  </label>

                  <select
                    value={formData.partnerType}
                    name="partnerType"
                    onChange={handleChange}
                    className={`form-input-standard cursor-pointer py-0 ${
                      errors.partnerType
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                        : ""
                    }`}
                  >
                    <option value="" disabled>
                      Select Partnership Type
                    </option>

                    <option value="Technology Partner">
                      Technology Alliance
                    </option>

                    <option value="Strategic Business Partner">
                      Strategic Business Partner
                    </option>

                    <option value="Compliance Partner">
                      Security & Compliance Partnership
                    </option>
                  </select>

                  {errors.partnerType && (
                    <p className="text-3xs text-red-500 font-semibold mt-1">
                      {errors.partnerType}
                    </p>
                  )}
                </div>

                {/* Integration Intentions */}
                <div className="space-y-3">
                  <label className="block text-xs font-bold text-navy-700 dark:text-navy-300 uppercase mb-2">
                    Integration Intentions
                  </label>

                  <textarea
                    placeholder="Describe your partnership goals or integration requirements."
                    name="details"
                    value={formData.details}
                    onChange={handleChange}
                    rows={4}
                    className={`form-input-standard h-auto py-2.5 resize-none ${
                      errors.details
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                        : ""
                    }`}
                  />

                  {errors.details && (
                    <p className="text-3xs text-red-500 font-semibold mt-1">
                      {errors.details}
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

                <Turnstile
                  siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                  onSuccess={(token) => {
                    setCaptchaToken(token);
                  }}
                  onExpire={() => {
                    setCaptchaToken("");
                  }}
                />

                <button
                  type="submit"
                  disabled={isSubmitting || !captchaToken}
                  className="btn-primary-standard btn-md w-full disabled:opacity-50"
                >
                  {isSubmitting
                    ? "Sending..."
                    : !captchaToken
                      ? "Verify Captcha"
                      : "Submit Alliance Request"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
