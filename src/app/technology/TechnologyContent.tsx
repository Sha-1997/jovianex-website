"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Binary, 
  CloudLightning, 
  ShieldCheck, 
  GitBranch, 
  Network, 
  Database,
  Check 
} from "lucide-react";

export default function TechnologyContent() {
  const techPillars = [
    {
      icon: Binary,
      title: "AI & Machine Learning",
      description: "Proprietary transformers and localized deep learning loops optimized for logistics and candidate screening. We fine-tune models to operate within strict token limits.",
      points: ["Dynamic model fine-tuning", "Autonomous inference caching", "Semantic safety alignments"]
    },
    {
      icon: CloudLightning,
      title: "Cloud & Edge Infrastructure",
      description: "Sovereign cloud nodes deployed on green-energy networks. We route queries dynamically to edge nodes to guarantee single-digit millisecond latency.",
      points: ["12+ Global Edge Regions", "Green-energy powered servers", "Hybrid edge-cloud distribution"]
    },
    {
      icon: ShieldCheck,
      title: "Zero-Trust Cybersecurity",
      description: "SOC2 Type II, ISO 27001, and GDPR compliance built directly into our codebase. Every request is cryptographically signed and sandbox validated.",
      points: ["Cryptographic data signing", "Sovereign tenant isolation", "Continuous penetration audits"]
    },
    {
      icon: GitBranch,
      title: "DevOps & Scale Pipelines",
      description: "Kubernetes orchestrations handling auto-scaling pools. We deploy updates with zero-downtime canary pipelines monitored by anomaly-detection AI.",
      points: ["Canary zero-downtime rolls", "Autonomous container scaling", "Real-time telemetry alerts"]
    },
    {
      icon: Network,
      title: "Microservices & Event Meshes",
      description: "Ultra-low-latency APIs written in Rust and Go. We leverage high-frequency event streaming networks to keep ecosystem databases synchronized.",
      points: ["Sub-millisecond API response", "Distributed event streaming", "Lock-free memory databases"]
    },
    {
      icon: Database,
      title: "Intelligent Data Mesh",
      description: "A singular secure database architecture mapping user data profiles. This allows cross-platform intelligence while maintaining privacy.",
      points: ["Singular data schema", "Vector database indices", "Anonymized consumer profiles"]
    }
  ];

  return (
    <div className="relative isolate py-20 px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Background decoration */}
      <div className="absolute top-1/4 right-10 h-75 w-75 rounded-full bg-blue-400/5 dark:bg-brand-blue/5 blur-[80px] pointer-events-none" />

      {/* Header */}
      <motion.div 
        className="text-center max-w-3xl mx-auto mb-20"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue dark:text-brand-sky">
          System Architecture
        </span>
        <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-navy-900 dark:text-white">
          Our Technology Stack
        </h1>
        <p className="mt-6 text-base sm:text-lg text-navy-600 dark:text-navy-400 leading-relaxed">
          Engineered for high-volume transactions and strict compliance. Explore the technical core that powers JovianeX corporate platforms.
        </p>
      </motion.div>

      {/* Tech Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {techPillars.map((tech, index) => (
          <motion.div 
            key={tech.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="glass-card rounded-2xl p-8 border border-navy-200 dark:border-navy-800 flex flex-col justify-between"
          >
            <div>
              <div className="h-10 w-10 rounded-lg bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center justify-center mb-6">
                <tech.icon className="h-5 w-5 text-brand-blue dark:text-brand-sky" />
              </div>
              <h3 className="text-base font-bold text-navy-900 dark:text-white mb-3">
                {tech.title}
              </h3>
              <p className="text-xs sm:text-sm text-navy-600 dark:text-navy-400 leading-relaxed mb-6">
                {tech.description}
              </p>
            </div>
            <ul className="space-y-2 border-t border-navy-100 dark:border-navy-850 pt-4">
              {tech.points.map((pt, i) => (
                <li key={i} className="flex items-center gap-2 text-xs text-navy-800 dark:text-navy-200 font-medium">
                  <Check className="h-3.5 w-3.5 text-brand-blue dark:text-brand-sky shrink-0" />
                  {pt}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </section>

    </div>
  );
}
