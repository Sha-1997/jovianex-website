"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  Cpu, 
  TrendingUp, 
  Globe, 
  Zap, 
  PhoneCall,
  Star
} from "lucide-react";

export default function WhyJovianeXContent() {
  const corporateDifferentiators = [
    {
      icon: Cpu,
      title: "AI-First Native Architecture",
      description: "Unlike legacy SaaS platforms that bundle AI as an afterthought, our codebases are designed with predictive model interfaces at their core, resulting in 10x greater automation efficiency."
    },
    {
      icon: ShieldCheck,
      title: "Hardened Enterprise Security",
      description: "Our pipelines exceed standard requirements, utilizing dedicated VPC sandboxing, sovereign tenant databases, and continuous hardware-layer audit trails."
    },
    {
      icon: TrendingUp,
      title: "Guaranteed Global Scale & SLAs",
      description: "We guarantee 99.99% system uptime backed by legally binding SLAs, supported by auto-scaling microservices running on global edge clouds."
    },
    {
      icon: Globe,
      title: "Sovereign Tech Alignment",
      description: "We adapt to national database storage laws, ensuring sensitive consumer data stays within geographic boundaries, avoiding global compliance friction."
    },
    {
      icon: Zap,
      title: "Sub-Millisecond APIs",
      description: "Written in Go and Rust, our endpoints respond in single-digit milliseconds, enabling high-frequency event synchronization across all platforms."
    },
    {
      icon: PhoneCall,
      title: "Dedicated Corporate Support",
      description: "Every enterprise tenant receives a dedicated squad of system architects and custom software developers to handle bespoke pipeline integrations."
    }
  ];

  const testimonials = [
    {
      quote: "Transitioning our entire delivery infrastructure to JovianeX slashed dispatch lag times by 40% and immediately aligned our operations with local environmental compliance codes.",
      author: "Creative Director",
      company: "Apex Food Networks"
    },
    {
      quote: "The Skill Mesh recruitment engine reduced our executive search cycle from 6 weeks to 4 days, matching senior architects with complete skill alignment.",
      author: "Chief Operations Officer",
      company: "Nordic Tech Alliances"
    }
  ];

  return (
    <div className="relative isolate py-20 px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 h-87.5 w-87.5 rounded-full bg-blue-400/5 dark:bg-brand-blue/5 blur-[80px] pointer-events-none" />

      {/* Header */}
      <motion.div 
        className="text-center max-w-3xl mx-auto mb-20"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue dark:text-brand-sky">
          Corporate Advantages
        </span>
        <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-navy-900 dark:text-white">
          Why Corporate Leaders Choose JovianeX
        </h1>
        <p className="mt-6 text-base sm:text-lg text-navy-600 dark:text-navy-400 leading-relaxed">
          Unifying scale, speed, and strict regulatory compliance. Learn how we deliver architectural stability to the world's leading brands.
        </p>
      </motion.div>

      {/* Differentiators Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
        {corporateDifferentiators.map((diff, index) => (
          <motion.div 
            key={diff.title}
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
            className="bg-white dark:bg-navy-900 border border-navy-200 dark:border-navy-850 rounded-2xl p-8 hover:shadow-lg transition-all"
          >
            <div className="h-10 w-10 rounded-lg bg-navy-50 dark:bg-navy-850 flex items-center justify-center mb-6">
              <diff.icon className="h-5 w-5 text-brand-blue dark:text-brand-sky" />
            </div>
            <h3 className="text-base font-bold text-navy-900 dark:text-white mb-3">
              {diff.title}
            </h3>
            <p className="text-xs sm:text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
              {diff.description}
            </p>
          </motion.div>
        ))}
      </section>

      {/* Corporate Testimonials */}
      <section className="mb-24">
        <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white text-center mb-12">
          Partner Success Testimonials
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((test, i) => (
            <div key={i} className="glass-card rounded-2xl p-8 border border-navy-200 dark:border-navy-800 flex flex-col justify-between">
              <p className="text-sm sm:text-base text-navy-700 dark:text-navy-300 italic leading-relaxed mb-6">
                &ldquo;{test.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-brand-blue/10 flex items-center justify-center">
                  <Star className="h-4 w-4 text-brand-blue dark:text-brand-sky fill-brand-blue dark:fill-brand-sky" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-navy-900 dark:text-white">{test.author}</h4>
                  <p className="text-xs text-navy-500">{test.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
