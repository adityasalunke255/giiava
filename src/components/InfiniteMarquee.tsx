"use client";

import { motion } from "framer-motion";
import { BadgeCheck, ShieldCheck, FileCheck } from "lucide-react";

const logos = [
  "Cargill", "Tyson", "JBS", "CP Foods", "Nutreco", "ForFarmers", "De Heus", "Purina"
];

export function InfiniteMarquee() {
  // Duplicate arrays to create a seamless loop
  const duplicatedLogos = [...logos, ...logos, ...logos];

  return (
    <div className="w-full overflow-hidden bg-surface-container-high/40 border-y border-outline-variant/30 py-6">
      <div className="relative flex items-center">
        <motion.div
          className="flex whitespace-nowrap items-center gap-16 px-8"
          animate={{ x: ["0%", "-33.33%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 25,
          }}
        >
          {duplicatedLogos.map((logo, index) => (
            <div key={index} className="flex items-center gap-2 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
              <span className="text-xl font-headline-md font-bold text-deep-forest tracking-tight">
                {logo}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="flex justify-center gap-8 mt-6">
        <div className="flex items-center gap-2 text-on-surface-variant">
          <ShieldCheck className="w-5 h-5 text-deep-forest" />
          <span className="text-label-md">FSSC 22000 Certified</span>
        </div>
        <div className="flex items-center gap-2 text-on-surface-variant">
          <BadgeCheck className="w-5 h-5 text-deep-forest" />
          <span className="text-label-md">Halal Compliant</span>
        </div>
        <div className="flex items-center gap-2 text-on-surface-variant">
          <FileCheck className="w-5 h-5 text-deep-forest" />
          <span className="text-label-md">Kosher Certified</span>
        </div>
      </div>
    </div>
  );
}
