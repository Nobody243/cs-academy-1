"use client";

import React from 'react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Users, Award, Globe } from 'lucide-react';
import contentData from '@/data/content.json';

export default function AboutHero() {
  const { company } = contentData;

  return (
    <div className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <Badge className="bg-gradient-to-r from-teal-500/20 to-blue-500/20 text-teal-300 border-teal-500/30 px-4 py-2 mb-6">
              <Award className="w-4 h-4 mr-2" />
              Founded in {company.foundedYear}
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-white">About </span>
              <span className="bg-gradient-to-r from-teal-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                {company.name}
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed">
              {company.description}
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start mb-2">
                  <Users className="w-6 h-6 text-teal-400 mr-2" />
                  <span className="text-2xl font-bold text-white">{company.employeeCount}</span>
                </div>
                <p className="text-gray-400">Team Members</p>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start mb-2">
                  <Globe className="w-6 h-6 text-blue-400 mr-2" />
                  <span className="text-2xl font-bold text-white">{company.globalOffices.length + 1}</span>
                </div>
                <p className="text-gray-400">Global Offices</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              {company.awards.map((award, index) => (
                <Badge key={index} variant="outline" className="border-slate-600 text-slate-300">
                  <Award className="w-3 h-3 mr-1" />
                  {award}
                </Badge>
              ))}
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative lg:mt-0 mt-12">
            <div className="relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop"
                  alt="CS Academy Team"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
              </div>

              {/* Floating Stats */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-teal-500 to-blue-500 text-white p-4 rounded-xl shadow-lg z-20">
                <div className="text-2xl font-bold">50K+</div>
                <div className="text-xs">Graduates</div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-xl shadow-lg z-20">
                <div className="text-2xl font-bold">{company.foundedYear}</div>
                <div className="text-xs">Founded</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
