"use client";

import React from "react";
import Logo from "@/components/Logo";

export default function Offline() {
  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6 py-24 bg-slate-50 dark:bg-navy-950 transition-colors duration-300">
      {/* Ambient background glow */}
      <div className="absolute inset-0 -z-10 bg-slate-50 dark:bg-navy-950 transition-colors duration-300">
        <div className="absolute top-1/4 left-1/4 h-75 w-75 rounded-full bg-navy-400/5 dark:bg-navy-850/5 blur-[80px] pointer-events-none" />
      </div>

      <div className="max-w-md w-full text-center space-y-8">
        <div className="flex justify-center">
          <Logo showText={false} className="h-16 w-16" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl font-extrabold tracking-tight text-navy-900 dark:text-white sm:text-4xl">Connection Lost</h1>
          <p className="text-sm text-navy-600 dark:text-navy-450 leading-relaxed">
            Please check your internet connection. We will re-establish connectivity as soon as you are back online.
          </p>
        </div>
        <div className="flex justify-center pt-4">
          <button onClick={handleRetry} className="btn-primary-standard btn-md">
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
}
