import React from "react";
import {
  Landmark,
  Cpu,
  Code,
  CloudLightning,
  ShieldCheck,
  Layers,
  Network,
  Sparkles,
} from "lucide-react";

const corporateHighlights = [
  {
    icon: Landmark,
    title: "UAE Registered Tech Company",
    desc: "Headquartered in the United Arab Emirates, JovianeX Technologies operates in alignment with Middle East and international corporate regulatory frameworks, ensuring secure, compliant, and scalable technology solutions for businesses worldwide.",
  },
  {
    icon: Cpu,
    title: "AI-First Digital Ecosystem",
    desc: "Every module operates on a unified intelligent technology backbone, replacing fragmented legacy systems with a scalable, connected digital infrastructure designed for seamless data flow, automation, and enterprise efficiency.",
  },
  {
    icon: Code,
    title: "Enterprise Software Solutions",
    desc: "High-performance backend systems engineered with Go and Rust to process large-scale financial and logistics transaction workloads with enhanced speed, reliability, security, and scalability.",
  },
  {
    icon: CloudLightning,
    title: "Cloud-Native Architecture",
    desc: "Resilient cloud-native clusters deployed across hybrid and edge cloud environments to ensure high availability, fault tolerance, and reduced dependency on single points of failure.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Security Standards",
    desc: "Engineered with enterprise-grade security practices to support SOC 2 Type II, ISO 27001, and HIPAA-aligned data protection standards. Our secure infrastructure focuses on data privacy, compliance readiness, encryption, access control, and reliable storage frameworks for modern digital enterprises.",
  },
  {
    icon: Layers,
    title: "Scalable AI Platforms",
    desc: "Adaptive AI platforms powered by locally fine-tuned transformer models, optimized for high-performance inference, intelligent data processing, and advanced vector search operations.",
  },
  {
    icon: Network,
    title: "Multi-Platform Digital Mesh",
    desc: "A unified digital infrastructure that integrates logistics telemetry, recruitment data, CRM systems, and food delivery platforms into a connected database mesh enabling seamless data synchronization and intelligent system integration.",
  },
  {
    icon: Sparkles,
    title: "Future-Ready Technology",
    desc: "Continuous investment in foundational AI research and development to build adaptable technology platforms capable of evolving with emerging cloud architectures and next-generation infrastructure requirements.",
  },
];

export default function Highlights() {
  return (
    <section className="section-standard">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-x-2 rounded-full px-3.5 py-1 uppercase text-xs font-semibold leading-6 text-brand-blue dark:text-brand-sky bg-brand-blue/5 border border-brand-blue/10 mb-8 dark:bg-brand-sky/5 dark:border-brand-sky/10">
          <span className="h-2.5 w-2.5 rounded-full bg-current shrink-0"></span>
          Key Indicators
        </div>

        <h2 className="text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
          Corporate <span className="reveal-text">Highlights</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {corporateHighlights.map((hl) => {
          const Icon = hl.icon;

          return (
            <div
              key={hl.title}

              className="group relative glass-card-standard flex flex-col justify-between hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="h-12 w-12 rounded-xl bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-brand-blue dark:text-brand-sky" />
                </div>

                <h3 className="text-sm font-bold text-navy-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-sky transition-colors mb-2">
                  {hl.title}
                </h3>

                <p className="text-2xs sm:text-xs text-navy-600 dark:text-navy-400 leading-relaxed">
                  {hl.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
