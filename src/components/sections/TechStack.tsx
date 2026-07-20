import React from "react";
import {
  Binary,
  CloudLightning,
  ShieldCheck,
} from "lucide-react";


const techPillars = [
  {
    icon: Binary,
    title: "AI & Machine Learning",
    desc: "Building intelligent AI solutions with machine learning models, automation, predictive analytics, and data-driven insights.",
    iconBg: "bg-blue-500/10 dark:bg-brand-sky-500/10",
    iconColor: "text-white-500",
  },
  {
    icon: CloudLightning,
    title: "Cloud & Edge Infrastructure Solutions",
    desc: "Building secure, scalable cloud infrastructure with edge computing, optimized deployments, and sustainable enterprise solutions.",
    iconBg: "bg-blue-500/10 dark:bg-brand-sky-500/10",
    iconColor: "text-blue-500",
  },
  {
    icon: ShieldCheck,
    title: "Zero-Trust Cybersecurity",
    desc: "Implementing zero-trust security frameworks with SOC 2 Type II and ISO 27001 compliance to secure enterprise data, systems, and infrastructure.",
    iconBg: "bg-blue-500/10 dark:bg-brand-sky-500/10",
    iconColor: "text-orange-500",
  },
];



export default function TechStack() {

  return (

    <section className="py-24 max-w-7xl mx-auto px-6 lg:px-8 border-t border-navy-100 dark:border-navy-900/50">


      <div className="text-center max-w-3xl mx-auto mb-16">


        <div className="inline-flex items-center gap-x-2 rounded-full px-3.5 py-1 uppercase text-xs font-semibold leading-6 text-brand-blue dark:text-brand-sky bg-brand-blue/5 border border-brand-blue/10 mb-8 dark:bg-brand-sky/5 dark:border-brand-sky/10">

          <span className="h-2.5 w-2.5 rounded-full bg-current shrink-0"></span>

          Technical Framework

        </div>



        <h2 className="text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">

          Technology <span className="reveal-text">Stack</span>

        </h2>


      </div>





      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">


        {techPillars.map((tech)=>{


          const Icon = tech.icon;


          return (

            <div

              key={tech.title}

              className="group relative flex h-full"

            >


              <div className="glass-card-standard rounded-2xl p-8 border border-navy-200 dark:border-navy-800 flex flex-col h-full w-full transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">


                <div
                  className={`h-9 w-9 rounded-lg flex items-center justify-center mb-6 ${tech.iconBg}`}
                >

                  <Icon className={`w-5 h-5 ${tech.iconColor}`} />

                </div>




                <h3
                  className="text-sm font-bold text-navy-900 dark:text-white mb-2 
                  group-hover:text-brand-blue dark:group-hover:text-brand-sky 
                  transition-colors duration-300"
                >

                  {tech.title}

                </h3>




                <p className="text-xs sm:text-sm text-navy-600 dark:text-navy-400 leading-relaxed">

                  {tech.desc}

                </p>


              </div>


            </div>

          );


        })}


      </div>


    </section>

  );

}