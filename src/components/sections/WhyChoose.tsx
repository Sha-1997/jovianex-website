"use client";

import React, { useState } from "react";
import {
  Cpu,
  ShieldCheck,
  Layers,
  HeartHandshake,
  Terminal,
  Target,
} from "lucide-react";


const whyDifferentiators = [
  {
    icon: Cpu,
    title: "AI-First Development",
    desc: "Building intelligent digital ecosystems with AI-native architectures, automated workflows, and embedded intelligence designed for modern applications.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Security",
    desc: "Ensuring enterprise-grade protection with tenant isolation, regional data residency, and advanced access control security frameworks.",
  },
  {
    icon: Layers,
    title: "Scalable Architecture",
    desc: "Designing scalable systems with microservices, edge databases, and flexible cloud architectures to support growing business workloads.",
  },
  {
    icon: HeartHandshake,
    title: "Customer-Centric Innovation",
    desc: "Creating innovative solutions through continuous customer feedback, rapid prototyping, and collaborative development with partners.",
  },
  {
    icon: Terminal,
    title: "Modern Technology Stack",
    desc: "Building high-performance software with modern technologies like Go and Rust to deliver secure, reliable, and scalable systems.",
  },
  {
    icon: Target,
    title: "Long-Term Product Vision",
    desc: "Building sovereign technology platforms that enable connected digital ecosystems, regional services, and future-ready infrastructure.",
  },
];


const faqs = [
  {
    q: "How does JovianeX guarantee data isolation across platforms?",
    a: "JovianeX ensures enterprise-grade data isolation by provisioning each client within a dedicated virtual private cloud (VPC) tenant environment. Our secure architecture uses isolated infrastructure, encrypted data transmission, and controlled API access to protect sensitive information.",
  },
  {
    q: "What certifications are held by the JovianeX platform backplane?",
    a: "The JovianeX platform follows enterprise security and compliance frameworks aligned with SOC 2 Type II, ISO/IEC 27001, GDPR, and HIPAA security requirements.",
  },
  {
    q: "Can the AI modules be custom-trained on private datasets?",
    a: "Yes. JovianeX provides customized AI solutions that can be fine-tuned using private enterprise datasets while maintaining security, privacy, and tenant-level isolation.",
  },
];



export default function WhyChoose() {

  const [openFaq, setOpenFaq] = useState<number | null>(null);


  return (

    <section className="section-standard">


      <div className="text-center max-w-3xl mx-auto mb-16">


        <div className="inline-flex items-center gap-x-2 rounded-full px-3.5 py-1 uppercase text-xs font-semibold leading-6 text-brand-blue dark:text-brand-sky bg-brand-blue/5 border border-brand-blue/10 mb-8 dark:bg-brand-sky/5 dark:border-brand-sky/10">

          <span className="h-2.5 w-2.5 rounded-full bg-current shrink-0"></span>

          Value Propositions

        </div>



        <h2 className="text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">

          Why Choose <span className="reveal-text">JovianeX</span>

        </h2>


      </div>





      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">


        {whyDifferentiators.map((diff)=>{


          const Icon = diff.icon;


          return (

            <div
              key={diff.title}
              className="group relative glass-card-standard flex flex-col justify-between bg-white dark:bg-navy-900 border border-navy-200 dark:border-navy-850 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >

              <div className="h-12 w-12 rounded-xl bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center justify-center mb-4">

                <Icon className="h-6 w-6 text-brand-blue dark:text-brand-sky" />

              </div>



              <h3 className="text-sm font-bold text-navy-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-sky transition-colors mb-2">

                {diff.title}

              </h3>



              <p className="text-2xs sm:text-xs text-navy-600 dark:text-navy-450 leading-relaxed">

                {diff.desc}

              </p>


            </div>

          );


        })}


      </div>






      <div className="max-w-3xl mx-auto space-y-4">


        <h3 className="text-lg font-bold text-center text-navy-900 dark:text-white mb-6">

          <span className="reveal-text">
            Ecosystem Integration FAQ
          </span>

        </h3>



        {faqs.map((faq,idx)=>{


          const isOpen = openFaq === idx;


          return (

            <div
              key={faq.q}
              className="group relative glass-card rounded-xl border border-navy-200 dark:border-navy-800 overflow-hidden bg-white/50 dark:bg-navy-900/40"
            >


              <button
                onClick={() =>
                  setOpenFaq(isOpen ? null : idx)
                }
                className="w-full text-left px-5 py-4 flex items-center justify-between text-navy-900 dark:text-white font-bold text-xs sm:text-sm group-hover:text-brand-blue dark:group-hover:text-brand-sky transition-colors"
              >

                <span>{faq.q}</span>


                <span
                  className={`text-navy-400 transform transition-transform duration-300 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>

              </button>




              <div
                className={`grid transition-all duration-300 ${
                  isOpen
                    ? "grid-rows-[1fr]"
                    : "grid-rows-[0fr]"
                }`}
              >

                <div className="overflow-hidden">


                  <div className="px-5 pb-4 text-2xs sm:text-xs text-navy-600 dark:text-navy-400 border-t border-navy-150/40 dark:border-navy-850/40 pt-3 leading-relaxed">

                    {faq.a}

                  </div>


                </div>

              </div>


            </div>

          );


        })}


      </div>


    </section>

  );

}