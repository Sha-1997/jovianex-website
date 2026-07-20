"use client";

import React from "react";
import Logo from "@/components/Logo";

export default function MaintenanceContent() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6 py-24 bg-slate-50 dark:bg-navy-950 transition-colors duration-300">
      {/* Ambient background glow */}
      <div className="absolute inset-0 -z-10 bg-slate-50 dark:bg-navy-950 transition-colors duration-300">
        <div className="absolute top-1/4 left-1/4 h-75 w-75 rounded-full bg-blue-400/5 dark:bg-brand-blue/5 blur-[80px] pointer-events-none" />
      </div>

      <div className="max-w-md w-full text-center space-y-8">
        <div className="flex justify-center">
          <Logo showText={true} className="h-16 w-16" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl font-extrabold tracking-tight text-navy-900 dark:text-white sm:text-4xl">We'll Be Back Soon</h1>
          <p className="text-sm text-navy-600 dark:text-navy-450 leading-relaxed">
            The platform backplane is currently undergoing scheduled infrastructure upgrades. We expect to be online shortly.
          </p>
        </div>
        <div className="border-t border-navy-200 dark:border-navy-800 pt-6 text-2xs text-navy-500">
          For urgent enquiries, please contact <a href="mailto:info@jovianex.com" className="text-brand-blue dark:text-brand-sky hover:underline">info@jovianex.com</a>
        </div>
      </div>
    </div>
  );
}
