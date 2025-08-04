"use client";

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, GraduationCap } from 'lucide-react';

interface CallToActionProps {
  title: string;
  description: string;
  primaryButton: {
    text: string;
    href: string;
  };
  secondaryButton?: {
    text: string;
    href: string;
  };
  className?: string;
}

export default function CallToAction({
  title,
  description,
  primaryButton,
  secondaryButton,
  className = "",
}: CallToActionProps) {
  return (
    <div className={`relative py-20 bg-gradient-to-r from-teal-600/20 to-cyan-600/20 ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-r from-teal-600/10 to-cyan-600/10 backdrop-blur-sm"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-gradient">
          {title}
        </h2>
        <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href={primaryButton.href}>
            <Button className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-base">
              <GraduationCap className="w-5 h-5 mr-2" />
              {primaryButton.text}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
          {secondaryButton && (
            <Link href={secondaryButton.href}>
              <Button variant="outline" className="border-gray-600 hover:border-teal-500 text-gray-300 hover:text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 text-base">
                {secondaryButton.text}
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
