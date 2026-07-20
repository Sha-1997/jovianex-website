"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldAlert } from "lucide-react";

export default function PrivacyContent() {
  return (
    <div className="relative isolate py-20 px-6 max-w-4xl mx-auto">
      <motion.div 
        className="space-y-6"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <ShieldAlert className="h-10 w-10 text-brand-blue dark:text-brand-sky" />
        <h1 className="text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="text-xs text-navy-500">Effective Date: June 30, 2026</p>
        
        <div className="text-sm text-navy-600 dark:text-navy-450 space-y-4 leading-relaxed">
          <p>
            At JovianeX Technologies, we prioritize the protection and confidentiality of client and consumer telemetry. This policy explains how we collect, store, and partition data across our intelligent digital ecosystems.
          </p>
          <h3 className="text-base font-bold text-navy-900 dark:text-white mt-8">1. Sovereign Partitioning</h3>
          <p>
            All enterprise data is logically isolated into secure tenant databases. If localized regulation demands geographic isolation, database backups are restricted to server regions situated inside state boundaries.
          </p>
          <h3 className="text-base font-bold text-navy-900 dark:text-white mt-8">2. Predictive Modeling Security</h3>
          <p>
            Telemetry used to train our route-optimization and candidate matching systems is fully anonymized. We strip all personally identifiable information (PII) before files are ingested by model training pipelines.
          </p>
          <h3 className="text-base font-bold text-navy-900 dark:text-white mt-8">3. Data Subject Rights</h3>
          <p>
            We comply fully with GDPR, CCPA, and APPI data subject directives. Subject requests to delete or export transaction history can be triggered directly via our CRM and platform client dashboards.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
