"use client";

import React, { useEffect } from "react";
import Logo from "@/components/Logo";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6 py-24 bg-slate-50 dark:bg-navy-950 transition-colors duration-300">
      {/* Ambient background glow */}
      <div className="absolute inset-0 -z-10 bg-slate-50 dark:bg-navy-950 transition-colors duration-300">
        <div className="absolute top-1/4 left-1/4 h-[300px] w-[300px] rounded-full bg-red-400/5 dark:bg-red-950/5 blur-[80px] pointer-events-none" />
      </div>

      <div className="max-w-md w-full text-center space-y-8">
        <div className="flex justify-center">
          <Logo showText={false} className="h-16 w-16" />
        </div>
        <div className="space-y-3">
          <h1 className="text-4xl font-extrabold tracking-tight text-navy-900 dark:text-white sm:text-5xl">500</h1>
          <h2 className="text-xl font-bold text-navy-800 dark:text-navy-100">Something Went Wrong</h2>
          <p className="text-sm text-navy-600 dark:text-navy-450 leading-relaxed">
            An unexpected error occurred. Our engineers have been notified. Please try again.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <button onClick={() => reset()} className="btn-primary-standard btn-md">
            Try Again
          </button>
          <a href="/" className="btn-secondary-standard btn-md">
            Return Home
          </a>
        </div>
      </div>
    </div>
  );
}
