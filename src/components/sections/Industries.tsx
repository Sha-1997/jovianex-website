import React from "react";
import Link from "next/link";
import {
  Utensils,
  Stethoscope,
  GraduationCap,
  Building2,
  Coins,
  Briefcase,
  Milestone,
  Landmark,
  ArrowRight,
} from "lucide-react";


function ShoppingBagIcon(
  props: React.SVGProps<SVGSVGElement>
) {
  return (
    <svg
      {...props}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
      />
    </svg>
  );
}



const industriesWeServe = [
  {
    icon: Utensils,
    name: "Restaurants & Hospitality",
  },
  {
    icon: ShoppingBagIcon,
    name: "Retail & Supply Chain",
  },
  {
    icon: Stethoscope,
    name: "Healthcare & Life Sciences",
  },
  {
    icon: GraduationCap,
    name: "Education & EdTech",
  },
  {
    icon: Building2,
    name: "Real Estate & Smart Cities",
  },
  {
    icon: Coins,
    name: "Finance, Banking & Insurtech",
  },
  {
    icon: Briefcase,
    name: "SMEs & Scaled Startups",
  },
  {
    icon: Milestone,
    name: "Multinational Enterprises",
  },
  {
    icon: Landmark,
    name: "Government & Public Infrastructure",
  },
];



export default function Industries() {

  return (

    <section className="py-24 max-w-7xl mx-auto px-6 lg:px-8 border-t border-navy-100 dark:border-navy-900/50">


      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">


        <div className="max-w-xl">


          <div className="inline-flex items-center gap-x-2 rounded-full px-3.5 py-1 uppercase text-xs font-semibold leading-6 text-brand-blue dark:text-brand-sky bg-brand-blue/5 border border-brand-blue/10 mb-8 dark:bg-brand-sky/5 dark:border-brand-sky/10">

            <span className="h-2.5 w-2.5 rounded-full bg-current shrink-0"></span>

            Market Verticals

          </div>



          <h2 className="text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">

            Industries <span className="reveal-text">We Serve</span>

          </h2>


        </div>





        <Link
          href="/industries"
          className="mt-4 md:mt-0 text-sm font-semibold text-brand-blue dark:text-brand-sky hover:underline inline-flex items-center gap-1"
        >

          Compare all platforms

          <ArrowRight className="h-4 w-4" />

        </Link>


      </div>






      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">


        {industriesWeServe.map((ind)=>{


          const Icon = ind.icon;


          return (

            <div

              key={ind.name}

              className="group flex items-center gap-4 rounded-xl bg-white dark:bg-navy-900 glass-card-standard hover:-translate-y-1 transition-all duration-300"

            >


              <div className="h-12 w-12 rounded-xl bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center justify-center">

                <Icon className="h-6 w-6 text-brand-blue dark:text-brand-sky" />

              </div>



              <span className="text-sm font-bold text-navy-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-sky transition-colors">

                {ind.name}

              </span>


            </div>

          );


        })}


      </div>


    </section>

  );

}