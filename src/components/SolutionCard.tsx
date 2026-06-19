"use client";

import { useRef, useState } from "react";
import { motion, useMotionTemplate, useSpring } from "framer-motion";

interface SolutionCardProps {
  icon: React.ReactNode;
  category: string;
  categoryColor: string;
  title: string;
  description: string;
  linkText: string;
  delay?: number;
}

export function SolutionCard({
  icon,
  category,
  categoryColor,
  title,
  description,
  linkText,
  delay = 0,
}: SolutionCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Springs for smooth following
  const mouseX = useSpring(0, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(0, { stiffness: 500, damping: 100 });

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  // Generate background gradient
  const background = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(165, 208, 185, 0.15), transparent 80%)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={`relative bg-surface-white/80 backdrop-blur-lg p-8 rounded-[24px] shadow-[0px_4px_20px_rgba(27,67,50,0.08)] border-l-4 ${categoryColor} border-t border-r border-b border-surface-white overflow-hidden group hover:-translate-y-1 transition-all duration-300`}
    >
      {/* Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[24px] opacity-0 transition duration-300 group-hover:opacity-100"
        style={{ background }}
      />
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div className="text-deep-forest p-2 bg-soft-sage/30 rounded-xl">
            {icon}
          </div>
          <span className="bg-soft-sage/50 text-deep-forest px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
            {category}
          </span>
        </div>
        <h3 className="text-deep-forest font-headline-md text-headline-md mb-4 leading-tight">
          {title}
        </h3>
        <p className="text-on-surface-variant text-body-md mb-6 leading-relaxed">
          {description}
        </p>
        <a className="text-deep-forest font-label-md flex items-center gap-2 group/link cursor-pointer">
          {linkText} <span className="group-hover/link:translate-x-2 transition-transform duration-300">→</span>
        </a>
      </div>
    </motion.div>
  );
}
