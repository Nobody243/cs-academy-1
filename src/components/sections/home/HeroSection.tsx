"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Spotlight } from '@/components/ui/Spotlight';
import { ArrowRight, Play, Star, Users, Award, TrendingUp } from 'lucide-react';
import contentData from '@/data/content.json';

export default function EnhancedHeroSection() {
  const { hero } = contentData;

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-rose-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Spotlight Effects - Optimized for mobile */}
      <Spotlight className="hidden sm:block -top-40 -left-20 md:-left-40 md:-top-60" fill="blue" id="hero-blue-desktop" />
      <Spotlight className="hidden md:block top-20 right-0 md:right-40 h-[60vh] w-[40vw]" fill="purple" id="hero-purple" />
      <Spotlight className="hidden lg:block bottom-20 left-20 md:left-60 h-[50vh] w-[35vw]" fill="rose" id="hero-rose" />
      
      {/* Mobile-optimized single spotlight */}
      <Spotlight className="sm:hidden -top-20 -left-10 h-[80vh] w-[120vw]" fill="blue" id="hero-blue-mobile" />

      {/* Background Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.03)_1px,transparent_0)] bg-[size:24px_24px] dark:bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.03)_1px,transparent_0)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent dark:from-slate-950 dark:via-transparent dark:to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center mb-6">
              <Badge className="bg-gradient-to-r from-teal-500/20 to-cyan-500/20 text-teal-600 dark:text-teal-500 dark:hover:text-teal-700 border-teal-500/30 px-4 py-2 group">
                <Star className="w-4 h-4 mr-2 fill-current group-hover:text-yellow-500" />
                #1 CS Education Platform
              </Badge>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6">
              <span className="text-gray-900 dark:text-white">{hero.title}</span>
              <br />
              <span className="bg-gradient-to-r from-teal-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                {hero.highlightText}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-gray-800 dark:text-gray-300 mb-8 max-w-2xl leading-relaxed">
              {hero.subtitle}
            </p>

            {/* Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {hero.stats.map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-800 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href={hero.ctaButtons[0].href}>
                <Button className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-base w-full sm:w-auto">
                  {hero.ctaButtons[0].text}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href={hero.ctaButtons[1].href}>
                <Button variant="outline" className="border-gray-400 dark:border-gray-600 hover:border-teal-500 text-gray-800 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 text-base w-full sm:w-auto">
                  <Play className="w-5 h-5 mr-2" />
                  {hero.ctaButtons[1].text}
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 text-sm text-gray-800 dark:text-gray-400">
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-2 text-teal-500 dark:text-teal-400" />
                50,000+ Active Learners
              </div>
              <div className="flex items-center">
                <Award className="w-4 h-4 mr-2 text-blue-500 dark:text-blue-400" />
                Industry Certified
              </div>
              <div className="flex items-center">
                <TrendingUp className="w-4 h-4 mr-2 text-purple-500 dark:text-purple-400" />
                94% Success Rate
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative lg:mt-0 mt-12">
            <div className="relative">
              {/* Main Image */}
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <Image
                  src={hero.heroImage}
                  alt="CS Academy Students Learning"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white p-4 rounded-xl shadow-lg z-20 transform hover:scale-110 transition-transform duration-300">
                <div className="text-2xl font-bold">94%</div>
                <div className="text-xs">Job Placement</div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-xl shadow-lg z-20 transform hover:scale-110 transition-transform duration-300">
                <div className="text-2xl font-bold">4.8★</div>
                <div className="text-xs">Student Rating</div>
              </div>

              {/* Background Decoration */}
              <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-2xl transform -rotate-2 z-0" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-900 to-transparent" />
    </div>
  );
}
