import React from "react";
import {
  Lightbulb,
  Scale,
  HeartHandshake,
  Award,
  ShieldCheck,
  Users,
  ShieldAlert,
  LineChart,
} from "lucide-react";

const coreValues = [
  {
    icon: Lightbulb,
    title: "Innovation",
    desc: "Advancing AI-powered technologies and intelligent solutions to drive efficiency, scalability, and digital transformation.",
  },
  {
    icon: Scale,
    title: "Integrity",
    desc: "Ensuring data sovereignty, tenant isolation, and secure technology practices through transparent and reliable systems.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Success",
    desc: "Empowering partners with dedicated technology experts and tailored solutions to achieve measurable business growth.",
  },
  {
    icon: Award,
    title: "Excellence",
    desc: "Delivering world-class technology solutions with high reliability, performance, and enterprise compliance standards.",
  },
  {
    icon: ShieldCheck,
    title: "Security",
    desc: "Implementing zero-trust security models with verified access controls and advanced data protection for enterprise systems.",
  },
  {
    icon: Users,
    title: "Collaboration",
    desc: "Building strategic partnerships and scalable technology ecosystems that drive innovation across industries.",
  },
  {
    icon: ShieldAlert,
    title: "Accountability",
    desc: "Ensuring responsible AI governance through transparent audits, bias prevention, and reliable decision-making frameworks.",
  },
  {
    icon: LineChart,
    title: "Continuous Improvement",
    desc: "Driving continuous optimization through AI innovation, system upgrades, and performance improvements for scalable technology solutions.",
  },
];

export default function CoreValues() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6 lg:px-8 border-t border-navy-100 dark:border-navy-900/50">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-x-2 rounded-full px-3.5 py-1 uppercase text-xs font-semibold leading-6 text-brand-blue dark:text-brand-sky bg-brand-blue/5 border border-brand-blue/10 mb-8 dark:bg-brand-sky/5 dark:border-brand-sky/10">
          <span className="h-2.5 w-2.5 rounded-full bg-current shrink-0"></span>
          Corporate Principles
        </div>

        <h2 className="text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
          Our <span className="reveal-text">Core Values</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {coreValues.map((val) => {
          const Icon = val.icon;

          return (
            <div
              key={val.title}

              className="group relative glass-card-standard flex flex-col justify-between bg-white dark:bg-navy-900 border border-navy-200 dark:border-navy-850 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="h-9 w-9 rounded-lg bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center justify-center mb-4">
                <Icon className="h-4.5 w-4.5 text-brand-blue dark:text-brand-sky" />
              </div>

              <h3 className="text-sm font-bold text-navy-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-sky transition-colors mb-2">
                {val.title}
              </h3>

              <p className="text-2xs sm:text-xs text-navy-600 dark:text-navy-400 leading-relaxed">
                {val.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
