"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  BookOpen,
  Scale,
  ShieldCheck,
  ArrowUpRight,
  Download,
  Building,
  Mail,
} from "lucide-react";

export default function InvestorsContent() {
  const corporateHighlights = [
    {
      icon: TrendingUp,
      title: "Strong Financial Growth",
      description:
        "Expanding across consumer mobility and enterprise AI SaaS solutions, with a focus on scalable innovation and sustainable growth. JovianeX has achieved a 42% compound annual growth rate (CAGR) over the past three years.",
    },
    {
      icon: Scale,
      title: "Rigorous Financial Governance",
      description:
        "Maintaining strong financial discipline through regular audits, transparent reporting practices, and compliance-focused processes to support investor confidence and operational excellence.",
    },
    {
      icon: ShieldCheck,
      title: "Intellectual Property Fortress",
      description:
        "Building a strong innovation portfolio with proprietary technologies across autonomous route optimization, AI-driven skill mapping, and secure cross-network data management systems.",
    },
  ];

  const financialReports = [
    { name: "2025 Annual Corporate Report", size: "4.2 MB", type: "PDF" },
    { name: "Q1 2026 Financial & SLA Statement", size: "1.8 MB", type: "PDF" },
    { name: "Sovereign AI Deployment Whitepaper", size: "3.5 MB", type: "PDF" },
  ];

  const governanceDetails = [
    { label: "Corporate Entity", value: "JovianeX Technologies Corporation" },
    { label: "Corporate Headquarters", value: "Ajman Free Zone, United Arab Emirates" },
    { label: "Technical Support Hub", value: "Thiruvananthapuram, Kerala, India" },
    { label: "Global Presence ", value: "United Arab Emirates, India" },
  ];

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
        <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue dark:text-brand-sky">
          <div className="inline-flex items-center gap-x-2 rounded-full px-3.5 py-1 uppercase text-xs font-semibold leading-6 text-brand-blue dark:text-brand-sky bg-brand-blue/5 border border-brand-blue/10 mb-8 dark:bg-brand-sky/5 dark:border-brand-sky/10">
            <span className="h-2.5 w-2.5 rounded-full bg-current shrink-0"></span>
            Investor Relations
          </div>
        </span>
        <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-navy-900 dark:text-white">
          Investors <span className="reveal-text">& Governance</span>
        </h1>
        <p className="mt-6 text-base sm:text-lg text-navy-600 dark:text-navy-400 leading-relaxed">
          Driving sustainable growth through robust technology infrastructure,
          transparent governance, and strategic innovation. Explore our
          financial highlights, growth models, and corporate updates.
        </p>
      </motion.div>

      {/* Financial stats summary */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {corporateHighlights.map((hl, index) => (
          <motion.div
            key={hl.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="group relative glass-card-standard rounded-2xl border border-navy-200 dark:border-navy-800 p-8 bg-white dark:bg-navy-900 hover:shadow-xl transition-all duration-300"
          >
            <div className="h-10 w-10 rounded-lg bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center justify-center mb-6">
              <hl.icon className="h-5 w-5 text-brand-blue dark:text-brand-sky" />
            </div>
            <h3 className="text-base font-bold text-navy-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-sky transition-colors mb-2">
              {hl.title}
            </h3>
            <p className="text-xs sm:text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
              {hl.description}
            </p>
          </motion.div>
        ))}
      </section>

      {/* Corporate Info & Reports */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
        {/* Governance Info */}
        <div className="lg:col-span-6 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
            Corporate <span className="reveal-text">Governance</span>
          </h2>
          <p className="text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
          We are committed to creating long-term shareholder value while maintaining the highest standards of user privacy, data security, and operational integrity. Our governance framework is guided by experienced leaders across data security, global supply chain management, and enterprise SaaS innovation.
          </p>
          <div className="border border-navy-200 dark:border-navy-800 rounded-2xl overflow-hidden bg-white dark:bg-navy-900">
            <div className="divide-y divide-navy-200 dark:divide-navy-800 text-xs sm:text-sm">
              {governanceDetails.map((detail, idx) => (
                <div key={idx} className="flex justify-between px-6 py-4">
                  <span className="font-semibold text-navy-500">
                    {detail.label}
                  </span>
                  <span className="text-navy-900 dark:text-white font-medium">
                    {detail.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reports Download */}
        <div className="lg:col-span-6 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
            Financial Filings <span className="reveal-text">& Reports</span>
          </h2>
          <p className="text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
            Read and download the latest reports detailing our transaction
            volumes, platform scale margins, and strategic goals.
          </p>
          <div className="space-y-4">
            {financialReports.map((report, idx) => (
              <div
                key={idx}
                className="group flex items-center justify-between p-4 rounded-xl bg-white dark:bg-navy-900 border border-navy-200 dark:border-navy-850 hover:border-brand-blue dark:hover:border-brand-sky transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center  mb-4 justify-center ">
                    <BookOpen className="h-6 w-6 text-brand-blue dark:text-brand-sky" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-navy-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-sky transition-colors">
                      {report.name}
                    </h4>
                    <p className="text-2xs text-navy-550">
                      {report.type} &bull; {report.size}
                    </p>
                  </div>
                </div>
                <Download className="h-4 w-4 text-navy-400 group-hover:text-brand-blue dark:group-hover:text-brand-sky transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investor Relations Contact */}
      <section className="glass-card rounded-3xl p-8 sm:p-12 border border-navy-200 dark:border-navy-800 bg-navy-50/10 dark:bg-navy-900/5 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <Building className="mx-auto h-12 w-12 text-brand-blue dark:text-brand-sky" />
          <h2 className="text-2xl font-bold text-navy-900 dark:text-white">
            Investor <span className="reveal-text">Relations Contact</span>
          </h2>
          <p className="text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
            For major capital queries, institutional research, or governance
            inquiries, please reach out to our dedicated Investor Relations
            desk.
          </p>
          <div className="inline-flex items-center gap-2 text-brand-blue dark:text-brand-sky font-semibold hover:underline cursor-pointer">
            <Mail className="h-4.5 w-4.5" />
            <span>info@jovianex.com</span>
          </div>
        </div>
      </section>
    </div>
  );
}
