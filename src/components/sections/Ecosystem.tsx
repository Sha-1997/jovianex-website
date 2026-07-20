import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Utensils,
  UserCheck,
  PlaneTakeoff,
  Truck,
  HeartHandshake,
  Database,
} from "lucide-react";

const ecosystemPlatforms = [
  {
    name: "AI Delivery",
    desc: "Developing predictive AI algorithms to optimize dispatch operations, delivery routes, and real-time logistics performance.",
    link: "/ecosystem#food",
    icon: Utensils,
  },
  {
    name: "AI Jobs",
    desc: "Developing intelligent AI matching solutions to simplify talent sourcing, technical recruitment, and workforce resource management.",
    link: "/ecosystem#recruitment",
    icon: UserCheck,
  },
  {
    name: "AI Travel",
    desc: "Developing intelligent travel solutions with AI-powered itinerary planning, automated rescheduling, and smart disruption management for seamless journeys.",
    link: "/ecosystem#travel",
    icon: PlaneTakeoff,
  },
  {
    name: "AI Logistics",
    desc: "Developing AI-powered logistics solutions with cargo optimization, route intelligence, and real-time telemetry systems to improve industrial freight operations.",
    link: "/ecosystem#logistics",
    icon: Truck,
  },
  {
    name: "AI CRM",
    desc: "Developing AI-powered CRM solutions with intelligent customer support, conversational automation, and integrated client data management.",
    link: "/ecosystem#crm",
    icon: HeartHandshake,
  },
  {
    name: "Enterprise AI Solutions",
    desc: "Developing secure enterprise AI solutions with private AI models, natural language search, and data processing within protected cloud environments.",
    link: "/ecosystem#enterprise",
    icon: Database,
  },
];

export default function Ecosystem() {
  return (
    <section className="section-standard">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-x-2 rounded-full px-3.5 py-1 uppercase text-xs font-semibold leading-6 text-brand-blue dark:text-brand-sky bg-brand-blue/5 border border-brand-blue/10 mb-8 dark:bg-brand-sky/5 dark:border-brand-sky/10">
            <span className="h-2.5 w-2.5 rounded-full bg-current shrink-0"></span>
            Intelligent Platforms
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
            The JovianeX <span className="reveal-text">Digital Ecosystem</span>
          </h2>
        </div>

        <Link
          href="/ecosystem"
          className="mt-4 md:mt-0 text-sm font-semibold text-brand-blue dark:text-brand-sky hover:underline inline-flex items-center gap-1"
        >
          Compare all platforms
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {ecosystemPlatforms.map((platform) => {
          const Icon = platform.icon;

          return (
            <div
              key={platform.name}

              className="group relative glass-card-standard flex flex-col justify-between hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="h-12 w-12 rounded-xl bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center justify-center mb-4 text-brand-blue dark:text-brand-sky transition-colors">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="text-base font-bold text-navy-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-sky transition-colors mb-2">
                  {platform.name}
                </h3>

                <p className="text-2xs sm:text-xs text-navy-600 dark:text-navy-450 leading-relaxed">
                  {platform.desc}
                </p>
              </div>

              <Link
                href={platform.link}

                className="mt-4 inline-flex items-center text-xs font-semibold text-navy-600 dark:text-navy-450 leading-relaxed hover:text-brand-blue dark:hover:text-brand-sky transition-colors"
              >
                Learn more
                <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
