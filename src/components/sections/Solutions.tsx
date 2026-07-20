import React from "react";
import {
  Cpu,
  Terminal,
  CloudLightning,
  Workflow,
  Smartphone,
  Globe,
  Network,
  ArrowRight,
  Cloud,
  HelpCircle,
} from "lucide-react";
import Link from "next/link";


const solutionsList = [
  {
    id: "ai-ml-development",
    icon: Cpu,
    title: "AI & Intelligent Solutions",
    description:
      "Delivering intelligent technology solutions that help businesses automate processes, improve decision-making, and enhance operational efficiency through advanced digital capabilities.",
    link: "",
  },
  {
    id: "software-engineering",
    icon: Terminal,
    title: "Enterprise Software Development",
    description:
      "Building secure, scalable software platforms and enterprise applications that support complex business operations and long-term growth.",
    link: "#contact",
  },
  {
    id: "mobile-development",
    icon: Smartphone,
    title: "Mobile Application Development",
    description:
      "Creating responsive mobile experiences for iOS and Android with seamless functionality, user-friendly interfaces, and business-focused solutions.",
    link: "#contact",
  },
  {
    id: "web-development",
    icon: Globe,
    title: "Web Application Development",
    description:
      "Developing secure, scalable web platforms and modern digital experiences that help businesses improve customer engagement and operational performance.",
    link: "#contact",
  },
  {
    id: "cloud-devops",
    icon: Cloud,
    title: "Cloud & Infrastructure Solutions",
    description:
      "Designing secure and scalable cloud environments that improve reliability, performance, and business continuity.",
    link: "#contact",
  },
  {
    id: "digital-transformation",
    icon: Workflow,
    title: "Digital Transformation",
    description:
      "Helping organizations modernize legacy processes through digital solutions, workflow optimization, and technology-driven improvements.",
    link: "#contact",
  },
  {
    id: "api-integrations",
    icon: Network,
    title: "Enterprise Integration Solutions",
    description:
      "Seamlessly connect business applications, platforms, and data systems through secure APIs, middleware solutions, and scalable integration frameworks that improve operational efficiency and digital connectivity.",
    link: "#contact",
  },
  {
    id: "strategic-technology",
    icon: HelpCircle,
    title: "Technology Strategy & Consulting",
    description:
      "Enable smarter technology decisions with expert consulting, digital transformation strategies, architecture planning, and scalable solutions aligned with long-term business objectives.",
    link: "#contact",
  },
];



export default function Solutions() {

  return (

    <section className="section-standard">


      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">


        <div className="max-w-xl">


          <div className="inline-flex items-center gap-x-2 rounded-full px-3.5 py-1 uppercase text-xs font-semibold leading-6 text-brand-blue dark:text-brand-sky bg-brand-blue/5 border border-brand-blue/10 mb-8 dark:bg-brand-sky/5 dark:border-brand-sky/10">

            <span className="h-2.5 w-2.5 rounded-full bg-current shrink-0"></span>

            Market Verticals

          </div>



          <h2 className="text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">

            Enterprise <span className="reveal-text">Solutions</span>

          </h2>


        </div>




        <Link
          href="/solutions"
          className="mt-4 md:mt-0 text-sm font-semibold text-brand-blue dark:text-brand-sky hover:underline inline-flex items-center gap-1"
        >

          Compare all platforms

          <ArrowRight className="h-4 w-4" />

        </Link>


      </div>






      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">


        {solutionsList.map((sol)=>{


          const Icon = sol.icon;


          return (

            <div

              key={sol.title}

              className="group relative glass-card-standard flex flex-col justify-between bg-white dark:bg-navy-900 border border-navy-200 dark:border-navy-850 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"

            >


              <div>


                <div className="h-12 w-12 rounded-xl bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center justify-center mb-4">

                  <Icon className="h-6 w-6 text-brand-blue dark:text-brand-sky" />

                </div>




                <h3 className="text-sm font-bold text-navy-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-sky transition-colors mb-2">

                  {sol.title}

                </h3>




                <p className="text-2xs sm:text-xs text-navy-600 dark:text-navy-450 leading-relaxed">

                  {sol.description}

                </p>


              </div>





              <Link

                href={sol.link}

                className="mt-4 inline-flex items-center text-xs font-semibold text-navy-600 dark:text-navy-450 leading-relaxed hover:text-brand-blue dark:hover:text-brand-sky transition-colors"

              >

                Request a Consultation

                <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />

              </Link>


            </div>

          );


        })}


      </div>


    </section>

  );

}