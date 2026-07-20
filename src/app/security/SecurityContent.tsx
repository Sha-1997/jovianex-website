"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

export default function SecurityContent() {
  return (
    <div className="relative isolate py-20 px-6 max-w-4xl mx-auto">
      <motion.div 
        className="space-y-6"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <ShieldCheck className="h-10 w-10 text-brand-blue dark:text-brand-sky" />
        <h1 className="text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
          Security Policy
        </h1>
        <p className="text-xs text-navy-500">Effective Date: June 30, 2026</p>
        
        <div className="text-sm text-navy-600 dark:text-navy-450 space-y-4 leading-relaxed">
          <p>
            JovianeX Technologies is committed to maintaining industry-leading security structures. Our global platforms are designed to resist compromise and protect sensitive corporate data flows.
          </p>
          <h3 className="text-base font-bold text-navy-900 dark:text-white mt-8">1. Compliance Certifications</h3>
          <p>
            Our core architectures are audited annually by neutral security firms to confirm SOC2 Type II, ISO/IEC 27001, and HIPAA data storage compliance.
          </p>
          <h3 className="text-base font-bold text-navy-900 dark:text-white mt-8">2. Network Sandboxing</h3>
          <p>
            We run database systems inside isolated virtual private clouds (VPC). Direct external network access is blocked, and queries are checked using cryptographically signed access tokens.
          </p>
          <h3 className="text-base font-bold text-navy-900 dark:text-white mt-8">3. Continuous Vulnerability Management</h3>
          <p>
            Our DevOps pipelines perform static analysis and dependency vulnerability scans on every code commit. We run monthly penetration tests to discover and patch potential attack surfaces before they impact production grids.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
