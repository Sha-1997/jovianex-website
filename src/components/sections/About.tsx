import React from "react";

export default function About() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6 lg:px-8 border-t border-navy-100 dark:border-navy-900/50">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-12 space-y-6">

          <div className="inline-flex items-center gap-x-3 rounded-full border border-brand-blue/10 bg-brand-blue/5 px-4 py-1 text-xs font-semibold leading-6 text-brand-blue dark:border-brand-sky/10 dark:bg-brand-sky/5 dark:text-brand-sky mb-8">
            <span className="h-2.5 w-2.5 rounded-full bg-current shrink-0"></span>
            <span>BEYOND DIGITAL TRANSFORMATION</span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
            Building Intelligent Digital{" "}
            <span className="reveal-text">Ecosystems</span> with AI
          </h2>

          <p className="text-sm sm:text-base text-navy-600 dark:text-navy-400 leading-relaxed">
            Based in the UAE, JovianeX Technologies is an artificial
            intelligence and software technology company delivering AI-powered
            solutions, enterprise software development, and intelligent digital
            platforms. We create secure cloud-based platforms, automation
            solutions, and scalable digital infrastructure that help businesses
            improve efficiency, optimize operations, and accelerate digital
            transformation.
          </p>

          <p className="text-sm sm:text-base text-navy-600 dark:text-navy-400 leading-relaxed">
            Our expertise includes artificial intelligence solutions, cloud
            platforms, enterprise automation, and digital transformation
            technologies that help organizations improve operational efficiency
            and create seamless data-driven workflows. By standardizing database
            protocols, application platforms, and integration layers, we enable
            secure data connectivity, optimized cloud operations, and reliable
            technology infrastructure while supporting data security, system
            isolation, and regional compliance requirements.
          </p>

          <p className="text-sm sm:text-base text-navy-600 dark:text-navy-400 leading-relaxed">
            JovianeX Technologies empowers businesses to accelerate digital
            transformation through innovative AI solutions, intelligent
            automation, and next-generation enterprise platforms designed to
            improve productivity, scalability, and operational intelligence for
            the future.
          </p>

        </div>
      </div>
    </section>
  );
}