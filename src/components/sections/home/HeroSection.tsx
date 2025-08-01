'use client';

import React from 'react';
import { Spotlight } from '@/components/ui/Spotlight';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';

export default function HeroSection() {
  return (
    <div className="relative min-h-screen bg-black/[0.96] antialiased bg-grid-black/[0.02] dark:bg-grid-white/[0.02] overflow-hidden">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 mb-8 text-sm font-medium text-neutral-400 bg-neutral-800/50 border border-neutral-700 rounded-full">
            <span className="w-2 h-2 bg-teal-500 rounded-full mr-2"></span>
            New courses launching in 2025
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Master Computer Science
            <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent block">
              Build Your Future
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-neutral-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join thousands of students learning cutting-edge programming, algorithms, and software development 
            with industry experts.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mb-10 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white">10K+</div>
              <div className="text-neutral-400">Students</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white">50+</div>
              <div className="text-neutral-400">Courses</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white">94%</div>
              <div className="text-neutral-400">Job Placement</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-semibold text-lg">
              Start Learning Today
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button variant="outline" size="lg" className="border-neutral-600 text-white hover:bg-neutral-800 px-8 py-3 rounded-lg font-semibold text-lg">
              <Play className="mr-2 w-5 h-5" />
              Watch Demo
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-neutral-600 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-neutral-400 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
