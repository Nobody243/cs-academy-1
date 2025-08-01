'use client';

import React from 'react';
import { Button } from '@/components/ui/button';

export default function CallToActionSection() {
  const handleEnrollClick = () => {
    // Navigate to courses or auth
    window.location.href = '/courses';
  };

  const handleBrochureClick = () => {
    // Handle brochure download
    alert('Brochure download feature coming soon!');
  };

  return (
    <section className="relative py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-r from-teal-600/20 to-blue-600/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-teal-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
          Ready to Start Your CS Journey?
        </h2>
        
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-800 dark:text-gray-300 mb-6 sm:mb-8 max-w-2xl lg:max-w-3xl mx-auto leading-relaxed">
          Join thousands of students who have transformed their careers with our comprehensive computer science programs.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center max-w-md sm:max-w-none mx-auto">
          <Button
            onClick={handleEnrollClick}
            className="bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white font-semibold py-3 px-6 sm:py-4 sm:px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-sm sm:text-base"
          >
            Enroll Now
          </Button>
          
          <Button
            onClick={handleBrochureClick}
            variant="outline"
            className="border border-gray-400 dark:border-gray-600 hover:border-teal-500 text-gray-800 dark:text-gray-300 hover:text-teal-700 dark:hover:text-teal-300 font-semibold py-3 px-6 sm:py-4 sm:px-8 rounded-lg transition-all duration-300 text-sm sm:text-base"
          >
            Download Brochure
          </Button>
        </div>
      </div>
    </section>
  );
}
