"use client";

import React from "react";
import { motion } from "framer-motion";
import { Info } from "lucide-react";

export default function CookiesContent() {
  return (
    <div className="relative isolate py-20 px-6 max-w-4xl mx-auto">
      <motion.div 
        className="space-y-6"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Info className="h-10 w-10 text-brand-blue dark:text-brand-sky" />
        <h1 className="text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
          Cookie Policy
        </h1>
        <p className="text-xs text-navy-500">Effective Date: June 30, 2026</p>
        
        <div className="text-sm text-navy-600 dark:text-navy-450 space-y-4 leading-relaxed">
          <p>
            JovianeX Technologies uses cookies and telemetry identifiers to map system sessions, save theme preferences, and optimize frontend loading speed.
          </p>
          <h3 className="text-base font-bold text-navy-900 dark:text-white mt-8">1. Essential Session Telemetry</h3>
          <p>
            These cookies are required to authenticate client dashboard portals, process secure API queries, and preserve local storage theme preferences (dark/light toggles).
          </p>
          <h3 className="text-base font-bold text-navy-900 dark:text-white mt-8">2. Analytics & Performance</h3>
          <p>
            We collect anonymized page load telemetry to verify Google PageSpeed metrics and identify potential loading lag on mobile browsers.
          </p>
          <h3 className="text-base font-bold text-navy-900 dark:text-white mt-8">3. Controlling Preferences</h3>
          <p>
            Clients can manage or block cookies via browser settings. Please note that disabling essential cookies will disable access to the secure developer dashboard.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
