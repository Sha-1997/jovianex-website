"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  UtensilsCrossed, 
  ShoppingBag, 
  Heart, 
  GraduationCap, 
  Building2, 
  Coins, 
  Briefcase, 
  Milestone, 
  Landmark 
} from "lucide-react";

export default function IndustriesContent() {
  const industries = [
    {
      icon: UtensilsCrossed,
      name: "Restaurants & Hospitality",
      description: "AI-powered solutions for smart dispatch management, automated inventory workflows, ingredient preparation tracking, and personalized menu recommendations to improve hospitality operations."
    },
    {
      icon: ShoppingBag,
      name: "Retail & Supply Chain",
      description: "Intelligent solutions that unify inventory management, logistics automation, and real-time data synchronization to enable faster, seamless order fulfillment."
    },
    {
      icon: Heart,
      name: "Healthcare & Life Sciences",
      description: "Secure AI-driven data solutions with compliant database management, patient record protection, and localized healthcare data storage."
    },
    {
      icon: GraduationCap,
      name: "Education & EdTech",
      description: "AI-powered learning and talent solutions that connect academic credentials, skill mapping, and enterprise hiring networks for smarter career pathways."
    },
    {
      icon: Building2,
      name: "Real Estate & Smart Cities",
      description: "Smart digital solutions for facility management, utility monitoring, and predictive maintenance using real-time data analytics and intelligent automation."
    },
    {
      icon: Coins,
      name: "Finance, Banking & Insurtech",
      description: "Secure financial technology solutions with compliant transaction systems, data protection, and regulatory-ready infrastructure supporting global and localized banking operations."
    },
    {
      icon: Briefcase,
      name: "SMEs & Scaled Startups",
      description: "Scalable AI solutions with seamless API integrations that help growing businesses access intelligent automation, advanced analytics, and enterprise-grade digital capabilities."
    },
    {
      icon: Milestone,
      name: "Multinational Enterprises",
      description: "Enterprise-grade intelligence platforms that unify global operations, integrate regional systems, and deliver secure, scalable infrastructure with high availability."
    },
    {
      icon: Landmark,
      name: "Government & Public Infrastructure",
      description: "Sovereign digital solutions with secure data architectures, localized processing, and intelligent infrastructure management to support public sector operations."
    }
  ];

  return (
    <div className="relative isolate py-20 px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/3 h-87.5 w-87.5 rounded-full bg-blue-400/5 dark:bg-brand-blue/5 blur-[80px] pointer-events-none" />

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
              Market Verticals
            </div>
        </span>
        <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-navy-900 dark:text-white">
          Industries <span className="reveal-text">We Serve</span> 
        </h1>
        <p className="mt-6 text-base sm:text-lg text-navy-600 dark:text-navy-400 leading-relaxed">
          Empowering organizations across critical industries with intelligent digital solutions, JovianeX integrates data, automation, and AI-driven technologies to enhance operational efficiency, scalability, and business autonomy. We support sectors including healthcare, education, finance, retail, manufacturing, logistics, hospitality, and public systems. 
        </p>
      </motion.div>

      {/* Industries Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {industries.map((ind, index) => (
          <motion.div 
            key={ind.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="group relative glass-card-standard rounded-2xl border border-navy-200 dark:border-navy-800 p-8 bg-white dark:bg-navy-900 hover:shadow-xl transition-all duration-300"
          >
           <div className="h-12 w-12 rounded-xl bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center  mb-4 justify-center ">
              <ind.icon className="h-6 w-6 text-brand-blue dark:text-brand-sky" /> 
            </div>
            <h3 className="text-base font-bold text-navy-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-sky transition-colors mb-2">
              {ind.name}
            </h3>
            <p className="text-xs sm:text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
              {ind.description}
            </p>
          </motion.div>
        ))}
      </section>

    </div>
  );
}
