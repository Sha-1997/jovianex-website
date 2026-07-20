"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Users, 
  Award, 
  Gift, 
  ChevronDown, 
  HelpCircle,
  Clock,
  Layers,
  Heart
} from "lucide-react";

export default function MembershipContent() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const roadmapPhases = [
    {
      phase: "Phase 1",
      volume: "First 1,000 Members",
      price: "AED 49",
      duration: "3-Year Membership",
      value: "AED 1,500 Value",
      badge: "Best Value",
      active: true
    },
    {
      phase: "Phase 2",
      volume: "Next 4,000 Members",
      price: "AED 99",
      duration: "3-Year Membership",
      value: "AED 1,500 Value",
      badge: "Strategic Phase",
      active: false
    },
    {
      phase: "Phase 3",
      volume: "Next 5,000 Members",
      price: "AED 199",
      duration: "3-Year Membership",
      value: "AED 1,500 Value",
      badge: "Final Phase",
      active: false
    }
  ];

  const benefits = [
    {
      icon: Award,
      title: "Founding Member Recognition",
      desc: "Permanent inclusion on our digital founding members wall and special account insignia badge across all JovianeX platforms."
    },
    {
      icon: Clock,
      title: "3-Year Membership",
      desc: "Full premium access for 36 months across our primary AI solutions, completely bypassing standard annual pricing models."
    },
    {
      icon: Layers,
      title: "Priority Feature Access",
      desc: "Gain beta access to newly built modules and shape product roadmaps by participating in direct feedback loops with developers."
    },
    {
      icon: Gift,
      title: "Exclusive Founder Rewards",
      desc: "Automatic entry into milestone founder giveaways, drawing from our dedicated 2% subscription revenue reward pools."
    },
    {
      icon: ShieldCheck,
      title: "Early Platform Access",
      desc: "Instant sandbox credentials for upcoming services including AI Jobs, AI delivery, and AI CRM modules."
    },
    {
      icon: Heart,
      title: "Long-Term Value",
      desc: "Grandfathered renewal pricing options for life, ensuring your corporate subscription never increases to standard pricing tiers."
    }
  ];

  const faqs = [
    {
      q: "Who can become a Founding Member?",
      a: "Founding membership is open to individuals, startup founders, freelancers, and enterprise professionals who wish to join our ecosystem early. It is designed for those looking for long-term platform utility and exclusive priority access."
    },
    {
      q: "How long is the membership valid?",
      a: "Your membership is valid for exactly 3 years (36 months) from the activation date, covering premium features across the entire JovianeX suite of platforms as they are launched."
    },
    {
      q: "What happens after 10,000 members?",
      a: "Once we reach the limit of 10,000 members, the Founding Membership program closes permanently. All future accounts will be subject to our standard launch and growth subscription tiers starting from AED 499 per year."
    },
    {
      q: "How does the referral program work?",
      a: "Upon joining, you will receive a unique referral link. You can refer up to 10 paid members. Referral rewards, tracking metrics, and milestone benefits are governed according to our official Corporate Referral Policy."
    },
    {
      q: "How are giveaway winners selected?",
      a: "Giveaway events are scheduled at key membership milestones. The Founder Rewards Pool represents 2% of total subscription revenue, distributed transparently among verified founding members via randomized digital draws."
    }
  ];

  return (
    <div className="relative isolate overflow-hidden min-h-screen py-20 px-6 lg:px-8">
      {/* Ambient background glow */}
      <div className="absolute inset-0 -z-10 bg-slate-50 dark:bg-navy-950 transition-colors duration-300">
        <div className="absolute top-0 right-1/4 h-125 w-125 rounded-full bg-blue-400/5 dark:bg-brand-blue/5 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 h-100 w-100 rounded-full bg-indigo-400/5 dark:bg-brand-indigo/5 blur-[100px] pointer-events-none" />
      </div>

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto text-center mt-12 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <span className="inline-flex items-center gap-x-2 rounded-full px-3.5 py-1 text-xs font-semibold leading-6 text-brand-blue dark:text-brand-sky bg-brand-blue/5 border border-brand-blue/10 dark:bg-brand-sky/5 dark:border-brand-sky/10">
            <Sparkles className="h-3.5 w-3.5" />
            Limited Early Registration
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-navy-900 dark:text-white">
            Become a Founding Member
          </h1>
          <p className="text-base sm:text-lg text-navy-600 dark:text-navy-400 leading-relaxed max-w-2xl mx-auto">
            Join the first generation of JovianeX Technologies members and be part of building an AI-powered digital ecosystem from the beginning.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a 
              href="#pricing"
              className="group btn-primary-standard btn-lg w-full sm:w-auto"
            >
              Become a Founding Member
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <Link 
              href="/#contact"
              className="btn-secondary-standard btn-lg w-full sm:w-auto"
            >
              Business Enquiry
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Why Become a Founding Member */}
      <section className="max-w-7xl mx-auto mb-24">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">Why Join Early?</h2>
          <p className="text-xs sm:text-sm text-navy-500 mt-2">Discover the long-term enterprise value of our foundation program.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div 
                key={index}
                className="card-standard"
              >
                <div className="h-10 w-10 rounded-lg bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center justify-center mb-4">
                  <Icon className="h-5 w-5 text-brand-blue dark:text-brand-sky" />
                </div>
                <h3 className="text-sm font-bold text-navy-900 dark:text-white mb-2">{benefit.title}</h3>
                <p className="text-2xs sm:text-xs text-navy-550 leading-relaxed">{benefit.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Membership Roadmap & Pricing */}
      <section id="pricing" className="max-w-7xl mx-auto mb-24 scroll-mt-24">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">Membership Roadmap</h2>
          <p className="text-xs sm:text-sm text-navy-500 mt-2">Phased entry tiers based on early community adoption.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-12">
          {roadmapPhases.map((phase, idx) => (
            <div 
              key={idx}
              className={`rounded-3xl p-8 border relative flex flex-col justify-between transition-all duration-300 ${
                phase.active 
                  ? "bg-navy-900 text-white border-brand-blue shadow-xl dark:bg-navy-900"
                  : "bg-white dark:bg-navy-900 border-navy-200 dark:border-navy-800 text-navy-900 dark:text-white"
              }`}
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className={`text-2xs font-bold uppercase tracking-wider ${phase.active ? "text-brand-sky" : "text-navy-500"}`}>
                    {phase.phase}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-3xs font-semibold ${
                    phase.active 
                      ? "bg-brand-blue text-white" 
                      : "bg-navy-50 dark:bg-navy-800 text-navy-600 dark:text-navy-350"
                  }`}>
                    {phase.badge}
                  </span>
                </div>
                
                <h3 className={`text-lg font-bold ${phase.active ? "text-white" : "text-navy-900 dark:text-white"}`}>
                  {phase.volume}
                </h3>
                
                <div className="my-6">
                  <span className="text-4xl font-extrabold">{phase.price}</span>
                  <span className={`text-xs ml-1 ${phase.active ? "text-navy-300" : "text-navy-500"}`}>
                    / one-time
                  </span>
                </div>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-2 text-xs">
                    <ShieldCheck className={`h-4 w-4 shrink-0 ${phase.active ? "text-brand-sky" : "text-brand-blue"}`} />
                    <span>{phase.duration}</span>
                  </li>
                  <li className="flex items-center gap-2 text-xs">
                    <ShieldCheck className={`h-4 w-4 shrink-0 ${phase.active ? "text-brand-sky" : "text-brand-blue"}`} />
                    <span>{phase.value}</span>
                  </li>
                </ul>
              </div>

              <a
                href={phase.active ? "#register" : undefined}
                className={`w-full py-3 rounded-xl text-center text-xs font-bold transition-all ${
                  phase.active
                    ? "btn-primary-standard btn-md"
                    : "bg-navy-50 dark:bg-navy-800 text-navy-450 dark:text-navy-400 opacity-60 cursor-not-allowed"
                }`}
              >
                {phase.active ? "Secure Phase 1 Allocation" : "Locked (Coming Soon)"}
              </a>
            </div>
          ))}
        </div>

        {/* After 10,000 Founding Members Highlight Section */}
        <div className="rounded-3xl p-6 bg-brand-blue/5 border border-brand-blue/10 dark:bg-brand-sky/5 dark:border-brand-sky/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-sm font-bold text-navy-900 dark:text-white flex items-center gap-2">
              <Clock className="h-4 w-4 text-brand-blue dark:text-brand-sky" />
              After 10,000 Founding Members
            </h3>
            <p className="text-2xs sm:text-xs text-navy-550 leading-relaxed">
              Founding Membership will permanently close after the first 10,000 members. All subsequent registrations will transition to regular commercial schedules.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-center shrink-0 w-full md:w-auto">
            <div className="p-3 bg-white dark:bg-navy-900/60 rounded-xl border border-navy-200 dark:border-navy-800">
              <p className="text-3xs text-navy-500 font-semibold uppercase">Launch Offer</p>
              <p className="text-xs font-bold text-navy-900 dark:text-white">AED 249</p>
            </div>
            <div className="p-3 bg-white dark:bg-navy-900/60 rounded-xl border border-navy-200 dark:border-navy-800">
              <p className="text-3xs text-navy-500 font-semibold uppercase">Growth Offer</p>
              <p className="text-xs font-bold text-navy-900 dark:text-white">AED 299</p>
            </div>
            <div className="p-3 bg-white dark:bg-navy-900/60 rounded-xl border border-navy-200 dark:border-navy-800">
              <p className="text-3xs text-navy-500 font-semibold uppercase">Growth Phase</p>
              <p className="text-xs font-bold text-navy-900 dark:text-white">AED 399</p>
            </div>
            <div className="p-3 bg-white dark:bg-navy-900/60 rounded-xl border border-navy-200 dark:border-navy-800">
              <p className="text-3xs text-navy-500 font-semibold uppercase">Standard Pricing</p>
              <p className="text-xs font-bold text-navy-900 dark:text-white">AED 499/yr</p>
            </div>
          </div>
        </div>
      </section>

      {/* Referral & Giveaway Section */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
        
        {/* Referral card */}
        <div className="p-8 rounded-3xl bg-white dark:bg-navy-900 border border-navy-200 dark:border-navy-800 shadow-sm space-y-4">
          <div className="h-10 w-10 rounded-lg bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center justify-center">
            <Users className="h-5 w-5 text-brand-blue dark:text-brand-sky" />
          </div>
          <h3 className="text-base font-bold text-navy-900 dark:text-white">Referral Program</h3>
          <p className="text-2xs sm:text-xs text-navy-550 leading-relaxed">
            Every Founding Member receives a unique referral code inside their console panel. Each member can refer a maximum of <strong className="text-brand-blue dark:text-brand-sky">10 paid members</strong>. Referral rewards, tracking validations, and payouts are governed by the Company's Referral Policy.
          </p>
        </div>

        {/* Giveaway card */}
        <div className="p-8 rounded-3xl bg-white dark:bg-navy-900 border border-navy-200 dark:border-navy-800 shadow-sm space-y-4">
          <div className="h-10 w-10 rounded-lg bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center justify-center">
            <Gift className="h-5 w-5 text-brand-blue dark:text-brand-sky" />
          </div>
          <h3 className="text-base font-bold text-navy-900 dark:text-white">Founder Giveaway</h3>
          <p className="text-2xs sm:text-xs text-navy-550 leading-relaxed">
            At major membership milestones, <strong className="text-brand-blue dark:text-brand-sky">2% of subscription revenue</strong> will be allocated to the Founder Rewards Pool. Rewards may include Cash Rewards, Laptops, Smartphones, Travel Vouchers, and restaurant benefits.
          </p>
        </div>

      </section>

      {/* Frequently Asked Questions */}
      <section className="max-w-3xl mx-auto mb-24">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">Frequently Asked Questions</h2>
          <p className="text-xs sm:text-sm text-navy-500 mt-2">Clear answers about membership benefits and allocations.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div 
                key={index}
                className="rounded-2xl border border-navy-200 dark:border-navy-800 bg-white dark:bg-navy-900/60 overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-bold text-navy-900 dark:text-white flex items-center gap-2">
                    <HelpCircle className="h-4 w-4 text-brand-blue dark:text-brand-sky shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown className={`h-4 w-4 text-navy-450 transition-transform ${isOpen ? "rotate-185" : ""}`} />
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="border-t border-navy-100 dark:border-navy-850"
                    >
                      <div className="px-6 py-4 text-2xs sm:text-xs text-navy-550 leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final Call-to-Action */}
      <section id="register" className="max-w-4xl mx-auto text-center py-16 px-8 rounded-3xl bg-navy-900 dark:bg-navy-900/80 border border-navy-855 text-white shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(ellipse_at_center,#1D4ED8_1px,transparent_1px)] bg-[size:16px_16px]" />
        
        <div className="relative space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold">Become a Founding Member Today</h2>
          <p className="text-xs sm:text-sm text-navy-300 max-w-lg mx-auto">
            Secure your Phase 1 access now. Once the allocation threshold is reached, pricing transitions automatically.
          </p>
          <button 
            onClick={() => alert("Registration system is currently being set up. Please check back shortly!")}
            className="group inline-flex items-center justify-center rounded-xl bg-brand-blue px-8 py-4 text-sm font-semibold text-white hover:bg-blue-600 hover:shadow-lg transition-all cursor-pointer"
          >
            Join Now
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>

    </div>
  );
}
