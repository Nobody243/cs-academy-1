"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Target, Eye, Heart, Users } from 'lucide-react';
import contentData from '@/data/content.json';

export default function OurMission() {
  const { company } = contentData;

  const values = [
    { title: "Excellence", description: "We strive for excellence in everything we do", icon: Target },
    { title: "Innovation", description: "Embracing cutting-edge technologies and teaching methods", icon: Eye },
    { title: "Accessibility", description: "Quality education should be accessible to everyone", icon: Users },
    { title: "Community", description: "Building a supportive learning community", icon: Heart }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
          Our Mission & Vision
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <h3 className="text-2xl font-bold text-teal-400 mb-4">Mission</h3>
            <p className="text-lg text-gray-300 leading-relaxed">{company.mission}</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-blue-400 mb-4">Vision</h3>
            <p className="text-lg text-gray-300 leading-relaxed">{company.vision}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {values.map((value, index) => {
          const IconComponent = value.icon;
          return (
            <Card key={index} className="bg-slate-800/50 border-slate-700 group hover:border-teal-500/50 transition-colors">
              <CardContent className="p-6 text-center">
                <IconComponent className="w-10 h-10 text-teal-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="text-xl font-bold text-white mb-3">{value.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
