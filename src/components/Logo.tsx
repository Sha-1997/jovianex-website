import React from "react";
import Image from "next/image";
interface LogoProps {
  className?: string;
  showText?: boolean;
}

export default function Logo({
  className = "h-11 w-11",
  showText = true,
}: LogoProps) {
  return (
    <div className="flex items-center space-x-3 group cursor-pointer select-none">
      {/* Official JovianeX Brand Logo Image */}
      <Image
        src="/images/logo.webp"
        alt="JovianeX Technologies"
        width={180}
        height={50}
        sizes="180px"
        priority
        className={`${className} shrink-0 rounded-lg object-contain transition-all duration-300 transform group-hover:scale-103 group-hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.25)]`}
      />

      {showText && (
        <span className="font-sans text-lg md:text-xl font-bold tracking-tight text-navy-900 dark:text-white transition-all duration-300">
          JovianeX
          <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-blue via-blue-500 to-orange-500 font-light ml-1 group-hover:brightness-110 transition-all duration-300">
            Technologies
          </span>
        </span>
      )}
    </div>
  );
}
