'use client';

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Filter,
  Search,
} from 'lucide-react';

interface CoursesHeaderProps {
  onSearchChange: (query: string) => void;
  onCategoryFilter: (category: string) => void;
  selectedCategory: string;
}

export default function CoursesHeader({ onSearchChange, onCategoryFilter, selectedCategory }: CoursesHeaderProps) {
  const categories = ['All', 'Web Development', 'Frontend', 'Backend', 'Database', 'Mobile'];

  return (
    <div className="text-center mb-12">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 transition-colors duration-300">
        Available Courses
      </h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8 transition-colors duration-300">
        Discover our beginner-friendly courses and start your learning journey today!
      </p>
      
      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-4 h-4" />
          <input
            type="text"
            placeholder="Search courses..."
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 transition-colors duration-300"
          />
        </div>
        <Button variant="outline" className="flex items-center gap-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700">
          <Filter className="w-4 h-4" />
          Filter
        </Button>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2 justify-center">
        {categories.map((category) => (
          <Badge
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            className="cursor-pointer px-3 py-1"
            onClick={() => onCategoryFilter(category)}
          >
            {category}
          </Badge>
        ))}
      </div>
    </div>
  );
}
