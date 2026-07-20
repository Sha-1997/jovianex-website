"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Utensils,
  UserCheck,
  PlaneTakeoff,
  Truck,
  HeartHandshake,
  Database,
  CheckCircle,
  TrendingUp,
  Sparkles,
} from "lucide-react";

export default function EcosystemContent() {
  const platforms = [
    {
      id: "food",
      name: "AI Delivery Platform",
      tagline: "Predictive gourmet dispatch and commercial culinary logistics.",
      icon: Utensils,
      description:
        "JovianeX’s AI-powered delivery platform uses predictive analytics to optimize food operations. By forecasting demand, it streamlines kitchen preparation and courier routing, enabling faster fulfillment and efficient, low-latency delivery at scale.",
      benefits: [
        "AI-driven pre-heating schedules for optimized cloud kitchen operations.",
        "Hyper-local delivery routing powered by real-time traffic and environmental data.",
        "Generative restaurant recommendations designed to improve customer engagement and increase conversions.",
      ],
      vision:
        "Building a fully autonomous kitchen-to-doorstep ecosystem that reduces urban food delivery waste through intelligent automation, predictive logistics, and sustainable transport optimization.",
    },
    {
      id: "recruitment",
      name: "AI Recruitment & Job Network",
      tagline: "Intelligent Talent Matching & Workforce Optimization Platform",
      icon: UserCheck,
      description:
        "JovianeX Talent Mesh leverages AI-powered skill graph models to transform recruitment. By analyzing multidimensional capabilities beyond traditional resumes, it intelligently matches candidates with organizational needs, enabling faster hiring decisions and more accurate talent discovery.",
      benefits: [
        "Automated multi-language screening and cognitive testing loops.",
        "Bias-insulated matching algorithms focusing purely on verified achievements.",
        "Predictive attrition indexes mapping future leadership needs.",
      ],
      vision:
        "A friction-free global labor market where individuals are instantly matched with roles that optimize their cognitive capabilities.",
    },
    {
      id: "travel",
      name: "AI Travel & Hospitality System",
      tagline: "Autonomous travel itinerary and transit backplane.",
      icon: PlaneTakeoff,
      description:
        "Our travel platform automates the complex chains of global hospitality. By negotiating booking routes directly with airlines and hotels in real-time, the platform adjusts booking schedules based on global disruption indexes.",
      benefits: [
        "Instantly rescheduled flights, lounges, and hotels during delays.",
        "Tailored corporate travel policies computed automatically.",
        "Carbon-offset optimizations computed for enterprise footprints.",
      ],
      vision:
        "A fluid global transit grid where borders, tickets, and bookings are unified under a single autonomous identity key.",
    },
    {
      id: "logistics",
      name: "AI Logistics Engine",
      tagline: "Hyper-local routing, freight coordination, and telemetry.",
      icon: Truck,
      description:
        "Powering the veins of distribution networks, our logistics platform orchestrates freight capacity, delivery routes, and custom clearance pipelines automatically. It connects regional shippers with vehicle capacity, lowering carbon metrics.",
      benefits: [
        "Sensing capacity and filling empty return journeys.",
        "Machine learning road condition telemetry protecting supply chains.",
        "Automated billing matching contracts against telemetry logs.",
      ],
      vision:
        "An intercontinental logistic mesh that adapts automatically to global trade currents and resource supplies.",
    },
    {
      id: "crm",
      name: "AI Customer Relationship Manager",
      tagline:
        "Generative customer relationships and workflow trigger engines.",
      icon: HeartHandshake,
      description:
        "Moving beyond basic text inputs, our CRM functions as a network of autonomous agents. It senses client issues, drafts immediate resolutions, handles billing adjustments, and prompts sales personnel when client churn risk rises.",
      benefits: [
        "Cognitive virtual support agents handling complex inquiries.",
        "Integrated sales pipeline trigger engines mapping market changes.",
        "Semantic search indexing historical support interactions.",
      ],
      vision:
        "To transition client relations from manual ticket-solving to an organic, predictive partnership model.",
    },
    {
      id: "enterprise",
      name: "Enterprise AI Solutions",
      tagline: "Bespoke fine-tuned language models and vector databases.",
      icon: Database,
      description:
        "For corporate structures requiring absolute privacy, JovianeX builds bespoke, fine-tuned private models. Deployed on secure localized infrastructure, our enterprise solutions synthesize private files and telemetry under sovereign control.",
      benefits: [
        "Private deployment inside sovereign VPC boundaries.",
        "Optimized inference pipelines lowering API costs by up to 60%.",
        "Continuous compliance monitoring flags potential data leakage.",
      ],
      vision:
        "Providing global operations with safe, absolute cognitive intelligence over proprietary corporate knowledge.",
    },
  ];

  return (
    <div className="relative isolate py-20 px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 h-100 w-100 rounded-full bg-blue-400/5 dark:bg-brand-blue/5 blur-[90px] pointer-events-none" />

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
            Core Platforms
          </div>
        </span>
        <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-navy-900 dark:text-white">
          Our <span className="reveal-text">Intelligent Ecosystem</span>
        </h1>
        <p className="mt-6 text-base sm:text-lg text-navy-600 dark:text-navy-400 leading-relaxed">
          Explore JovianeX’s Unified Technology Ecosystem Discover a powerful
          suite of intelligent digital solutions built on a secure, connected
          data mesh. JovianeX products work together to deliver scalable
          AI-driven innovation, streamlined operations, and enhanced efficiency
          across your entire technology ecosystem.
        </p>
      </motion.div>

      {/* Platforms list */}
      <div className="space-y-24">
        {platforms.map((platform, index) => (
          <section
            key={platform.id}
            id={platform.id}
            className="scroll-mt-28 border-b border-navy-100 dark:border-navy-900 pb-16 last:border-b-0"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Header column */}
              <div className="lg:col-span-5 space-y-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue/15 dark:bg-brand-blue/20">
                  <platform.icon className="h-6 w-6 text-brand-blue dark:text-brand-sky" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
                  {platform.name}
                </h2>
                <p className="text-sm font-semibold text-brand-blue dark:text-brand-sky">
                  {platform.tagline}
                </p>
                <p className="text-sm sm:text-base text-navy-600 dark:text-navy-400 leading-relaxed">
                  {platform.description}
                </p>
              </div>

              {/* Specs column */}
              <div className="lg:col-span-7 space-y-8 lg:pl-6">
                {/* Benefits */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-navy-900 dark:text-white flex items-center gap-2">
                    <CheckCircle className="h-4.5 w-4.5 text-brand-blue dark:text-brand-sky" />
                    Key Enterprise Value
                  </h3>
                  <ul className="grid grid-cols-1 gap-3">
                    {platform.benefits.map((benefit, i) => (
                      <li
                        key={i}
                        className="text-sm text-navy-600 dark:text-navy-400 flex items-start gap-2.5"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-blue dark:bg-brand-sky mt-2 shrink-0" />
                        <span className="leading-normal">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Future Vision */}
                <div className="rounded-2xl bg-navy-50/50 dark:bg-navy-900/40 p-6 border border-navy-100 dark:border-navy-800 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-navy-900 dark:text-white flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-brand-blue dark:text-brand-sky" />
                    Future Horizon
                  </h4>
                  <p className="text-xs sm:text-sm text-navy-600 dark:text-navy-400 leading-relaxed italic">
                    &ldquo;{platform.vision}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
