import React from "react";
import { Target, Cpu } from "lucide-react";


const visionMission = [
  {
    icon: Target,
    title: "Corporate Vision",
    content:
      "To become a trusted AI-powered technology company by building intelligent digital ecosystems, scalable AI solutions, and secure technology platforms that transform businesses and communities.",
    gradient:
      "bg-blue-500/5",
  },
  {
    icon: Cpu,
    title: "Corporate Mission",
    content:
      "To develop secure, scalable AI-powered platforms that empower businesses through intelligent automation, digital transformation, and innovative technology solutions.",
    gradient:
      "bg-indigo-500/5",
  },
];


export default function VisionMission() {

  return (

    <section className="py-24 max-w-7xl mx-auto px-6 lg:px-8 border-t border-navy-100 dark:border-navy-900/50">


      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">


        {visionMission.map((item)=>{


          const Icon = item.icon;


          return (

            <div
              key={item.title}
              className="glass-card-standard rounded-3xl p-8 sm:p-10 border border-navy-200 dark:border-navy-800 bg-linear-to-br from-white/80 to-navy-50/50 dark:from-navy-900/80 dark:to-navy-950/50 relative overflow-hidden flex flex-col justify-between min-h-[250px]"
            >


              <div
                className={`absolute top-0 right-0 h-40 w-40 ${item.gradient} rounded-full blur-2xl pointer-events-none`}
              />



              <div>


                <div className="h-10 w-10 rounded-lg bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center justify-center mb-6">

                  <Icon className="h-5 w-5 text-brand-blue dark:text-brand-sky" />

                </div>



                <h3 className="text-2xl font-bold text-navy-900 dark:text-white mb-4">

                  {item.title.split(" ")[0]}{" "}

                  <span className="reveal-text">

                    {item.title.split(" ")[1]}

                  </span>

                </h3>




                <p className="text-sm sm:text-base text-navy-700 dark:text-navy-300 leading-relaxed font-medium">

                  {item.content}

                </p>


              </div>


            </div>

          );


        })}


      </div>


    </section>

  );

}