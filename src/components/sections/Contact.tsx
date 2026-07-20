"use client";

import React, { useState } from "react";
import { Building2, Mail, Phone, MapPin, Sparkles } from "lucide-react";
import { Turnstile } from "@marsidev/react-turnstile";

interface ContactFormData {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  EnquiryType: string;
  message: string;
}

const globalOffices = [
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
    address: "Thiruvananthapuram, Kerala, India",
    phone: "+91 99 959 699 19",
    email: "info@jovianex.com",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    EnquiryType: "",
    message: "",
  });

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

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    const error = validateField(name, value);

    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};

    Object.keys(formData).forEach((key) => {
      if (key !== "companyName") {
        const error = validateField(
          key,
          formData[key as keyof ContactFormData],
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

    if (!captchaToken) {
      setSubmitError("Please verify captcha.");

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
        throw new Error(data.error || "Unable to send enquiry.");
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
    <section className="section-standard scroll-mt-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Contact Form Column */}
        <div className="lg:col-span-7">
          <div className="glass-card-standard rounded-3xl p-8 border border-navy-200 dark:border-navy-800 bg-white/50 dark:bg-navy-900/40">
            {contactSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="mx-auto h-10 w-10 rounded-full bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-brand-blue dark:text-brand-sky" />
                </div>

                <h3 className="text-base font-bold text-navy-900 dark:text-white">
                  Corporate Enquiry Logged
                </h3>

                <p className="text-xs text-navy-550 leading-relaxed">
                  Thank you. Your enquiry has been received successfully. Our
                  team will contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <h3 className="text-lg font-bold text-navy-900 dark:text-white flex items-center gap-2">
                  <Mail className="h-5 w-5 text-brand-blue dark:text-brand-sky" />
                  Connect Operations
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <label className="block text-2xs font-bold text-navy-500 uppercase">
                      Full Name *
                    </label>

                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      autoComplete="name"
                      placeholder="John Doe"
                      className={`form-input-standard ${
                        errors.fullName
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                          : ""
                      }`}
                    />

                    {errors.fullName && (
                      <p className="text-3xs text-red-500 font-semibold mt-1">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="space-y-3">
                    <label className="block text-2xs font-bold text-navy-500 uppercase">
                      Company Name (Optional)
                    </label>

                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      autoComplete="organization"
                      placeholder="e.g. Acme Corp"
                      className="form-input-standard"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <label className="block text-2xs font-bold text-navy-500 uppercase">
                      Business Email *
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      placeholder="john@company.com"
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

                  <div className="space-y-3">
                    <label className="block text-2xs font-bold text-navy-500 uppercase">
                      Mobile Number *
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                      placeholder="+971 50 000 0000"
                      className={`form-input-standard ${
                        errors.phone
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                          : ""
                      }`}
                    />

                    {errors.phone && (
                      <p className="text-3xs text-red-500 font-semibold mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-2xs font-bold text-navy-500 uppercase">
                    Enquiry Type *
                  </label>

                  <select
                    name="EnquiryType"
                    value={formData.EnquiryType}
                    onChange={handleChange}
                    className={`form-input-standard cursor-pointer py-0 ${
                      errors.EnquiryType
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                        : ""
                    }`}
                  >
                    <option value="" disabled>
                      Select Enquiry Subject
                    </option>

                    <option value="General">General Enquiry</option>

                    <option value="Business">Business Enquiry</option>

                    <option value="Partnership">Partnership</option>

                    <option value="Enterprise">Enterprise Solutions</option>

                    <option value="Careers">Careers</option>

                    <option value="Support">Technical Support</option>

                    <option value="Other">Other</option>
                  </select>

                  {errors.EnquiryType && (
                    <p className="text-3xs text-red-500 font-semibold mt-1">
                      {errors.EnquiryType}
                    </p>
                  )}
                </div>
                <div className="space-y-3">
                  <label className="block text-2xs font-bold text-navy-500 uppercase">
                    Message *
                  </label>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="How can we help your business?"
                    className={`form-input-standard h-auto py-2.5 resize-none ${
                      errors.message
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                        : ""
                    }`}
                  />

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

        {/* Contact Cards Column */}

        <div className="lg:col-span-5 space-y-6">
          <h2 className="text-2xl font-bold text-navy-900 dark:text-white">
            Global Offices & Hubs
          </h2>

          <div className="space-y-6">
            {globalOffices.map((office) => (
              <div
                key={office.city}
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
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Global Map Placeholder Section */}

      <section className="glass-card mt-12 rounded-3xl p-8 border border-navy-200 dark:border-navy-800 bg-navy-50/10 dark:bg-navy-900/5 overflow-hidden">
        <h3 className="text-base font-bold text-navy-900 dark:text-white mb-6 flex items-center gap-2">
          <Building2 className="h-5 w-5 text-brand-blue dark:text-brand-sky" />
          Global Office Location
        </h3>

        <div className="h-64 sm:h-80 w-full relative rounded-2xl overflow-hidden bg-white dark:bg-navy-900 border border-navy-200 dark:border-navy-800">
          <iframe
            className="w-full h-full"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28831.068752974046!2d55.44107224649546!3d25.40870682948102!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5828a03bc563%3A0x9e11214ae75b0bf2!2sFree%20Zone%20-%20Ajman!5e0!3m2!1sen!2sae!4v1784125018011!5m2!1sen!2sae"
            style={{
              border: 0,
            }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            title="JovianeX Global Office Location"
          />
        </div>
      </section>
    </section>
  );
}
