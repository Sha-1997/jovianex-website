

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Careers() {
  return (
    <section className="section-standard">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-8 space-y-6">
          <div className="inline-flex items-center gap-x-2 rounded-full px-3.5 py-1 uppercase text-xs font-semibold leading-6 text-brand-blue dark:text-brand-sky bg-brand-blue/5 border border-brand-blue/10 mb-8 dark:bg-brand-sky/5 dark:border-brand-sky/10">
         <span className="h-2.5 w-2.5 rounded-full bg-current shrink-0"></span>
          Careers & Opportunities
        </div>
        
          <h2 className="text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
            Build Next-Generation <span className="reveal-text">Digital Ecosystems</span>
          </h2>
          <p className="text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
           JovianeX Technologies is building a world-class engineering and product team focused on developing next-generation AI solutions, intelligent digital platforms, and scalable technology ecosystems. We welcome talented professionals who are passionate about innovation, software development, and creating impactful technology solutions.
          </p>
          <p className="text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
Join us to collaborate on meaningful projects, grow your technical expertise, and be part of a future-focused technology company offering flexible remote work opportunities.
          </p>
        </div>
        <div className="lg:col-span-4 flex justify-end">
          <Link href="/careers" className="btn-primary-standard btn-md">
            Explore Open Roles
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
