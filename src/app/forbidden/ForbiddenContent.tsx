"use client";

import React from "react";
import Link from "next/link";
import Logo from "@/components/Logo";

export default function ForbiddenContent() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6 py-24 bg-slate-50 dark:bg-navy-950 transition-colors duration-300">
      {/* Ambient background glow */}
      <div className="absolute inset-0 -z-10 bg-slate-50 dark:bg-navy-950 transition-colors duration-300">
        <div className="absolute top-1/4 left-1/4 h-75 w-75 rounded-full bg-orange-400/5 dark:bg-orange-950/5 blur-[80px] pointer-events-none" />
      </div>

      <div className="max-w-md w-full text-center space-y-8">
        <div className="flex justify-center">
          <Logo showText={false} className="h-16 w-16" />
        </div>
        <div className="space-y-3">
          <h1 className="text-4xl font-extrabold tracking-tight text-navy-900 dark:text-white sm:text-5xl">403</h1>
          <h2 className="text-xl font-bold text-navy-800 dark:text-navy-100">Access Denied</h2>
          <p className="text-sm text-navy-600 dark:text-navy-450 leading-relaxed">
            You do not have permission to access this resource. Please verify your credentials or contact system operations.
          </p>
        </div>
        <div className="flex justify-center pt-4">
          <Link href="/" className="btn-primary-standard btn-md">
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
