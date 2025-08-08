"use client";

import React from 'react';
import { cn } from '@/lib/utils';

interface UnderlineProps {
  className?: string;
  variant?: 'gradient' | 'solid' | 'dashed' | 'dotted';
  color?: 'teal' | 'cyan' | 'blue' | 'purple' | 'green' | 'red' | 'gray';
  thickness?: 'thin' | 'medium' | 'thick';
  animated?: boolean;
  width?: 'full' | 'auto' | 'half' | 'quarter';
}

export default function Underline({ 
  className,
  variant = 'gradient',
  color = 'teal',
  thickness = 'medium',
  animated = false,
  width = 'full'
}: UnderlineProps) {
  const baseClasses = "block";
  
  const variantClasses = {
    gradient: {
      teal: "bg-gradient-to-r from-teal-500 to-cyan-500",
      cyan: "bg-gradient-to-r from-cyan-500 to-blue-500",
      blue: "bg-gradient-to-r from-blue-500 to-indigo-500",
      purple: "bg-gradient-to-r from-purple-500 to-pink-500",
      green: "bg-gradient-to-r from-green-500 to-emerald-500",
      red: "bg-gradient-to-r from-red-500 to-rose-500",
      gray: "bg-gradient-to-r from-gray-400 to-slate-400"
    },
    solid: {
      teal: "bg-teal-500",
      cyan: "bg-cyan-500", 
      blue: "bg-blue-500",
      purple: "bg-purple-500",
      green: "bg-green-500",
      red: "bg-red-500",
      gray: "bg-gray-400"
    },
    dashed: {
      teal: "border-t-2 border-dashed border-teal-500",
      cyan: "border-t-2 border-dashed border-cyan-500",
      blue: "border-t-2 border-dashed border-blue-500", 
      purple: "border-t-2 border-dashed border-purple-500",
      green: "border-t-2 border-dashed border-green-500",
      red: "border-t-2 border-dashed border-red-500",
      gray: "border-t-2 border-dashed border-gray-400"
    },
    dotted: {
      teal: "border-t-2 border-dotted border-teal-500",
      cyan: "border-t-2 border-dotted border-cyan-500",
      blue: "border-t-2 border-dotted border-blue-500",
      purple: "border-t-2 border-dotted border-purple-500", 
      green: "border-t-2 border-dotted border-green-500",
      red: "border-t-2 border-dotted border-red-500",
      gray: "border-t-2 border-dotted border-gray-400"
    }
  };

  const thicknessClasses = {
    thin: variant === 'solid' || variant === 'gradient' ? "h-0.5" : "border-t",
    medium: variant === 'solid' || variant === 'gradient' ? "h-1" : "border-t-2", 
    thick: variant === 'solid' || variant === 'gradient' ? "h-2" : "border-t-4"
  };

  const widthClasses = {
    full: "w-full",
    auto: "w-auto",
    half: "w-1/2",
    quarter: "w-1/4"
  };

  const animationClasses = animated ? "transition-all duration-500 ease-in-out transform scale-x-0 animate-[expandWidth_0.8s_ease-out_forwards]" : "";

  return (
    <div 
      className={cn(
        baseClasses,
        variantClasses[variant][color],
        thicknessClasses[thickness],
        widthClasses[width],
        animationClasses,
        className
      )}
    />
  );
}

// CSS for animation (add to globals.css)
export const underlineAnimationCSS = `
@keyframes expandWidth {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

.animate-expandWidth {
  transform-origin: left;
  animation: expandWidth 0.8s ease-out forwards;
}
`;
