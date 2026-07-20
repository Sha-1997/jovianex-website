"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileText } from "lucide-react";

export default function TermsContent() {
  return (
    <div className="relative isolate py-20 px-6 max-w-4xl mx-auto">
      <motion.div 
        className="space-y-6"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <FileText className="h-10 w-10 text-brand-blue dark:text-brand-sky" />
        <h1 className="text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
          Terms of Service
        </h1>
        <p className="text-xs text-navy-500">Effective Date: June 30, 2026</p>
        
        <div className="text-sm text-navy-600 dark:text-navy-450 space-y-4 leading-relaxed">
          <p>
            Welcome to JovianeX Technologies. These Terms of Service govern your access to and use of our corporate websites, API endpoints, and cloud ecosystem platforms.
          </p>
          <h3 className="text-base font-bold text-navy-900 dark:text-white mt-8">1. License & Access</h3>
          <p>
            We grant enterprise clients a non-transferable, non-exclusive license to query our predictive endpoints, subject to the transaction volumes defined in your legal Service Level Agreement (SLA).
          </p>
          <h3 className="text-base font-bold text-navy-900 dark:text-white mt-8">2. Acceptable Interface Use</h3>
          <p>
            Users agree not to attempt to extract training weights, probe endpoints for security weaknesses, or reverse engineer route-optimization calculations.
          </p>
          <h3 className="text-base font-bold text-navy-900 dark:text-white mt-8">3. SLA & Termination</h3>
          <p>
            System performance guarantees and uptime calculations are defined exclusively in our written service contracts. Violating data integrity rules triggers automatic access lockouts.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
