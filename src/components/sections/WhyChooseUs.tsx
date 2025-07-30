"use client";
import React from "react";
import { StickyScroll } from "@/components/ui/sticky-scroll-reveal";

const CSschool = [
  {
    title: "Interactive Learning Experience",
    description:
      "Engage with interactive tutorials, real-time coding environments, and collaborative problem-solving exercises. Our platform helps students grasp core CS concepts through hands-on practice and immediate feedback from industry experts.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-500 to-emerald-500 text-white rounded-lg">
        <div className="text-center p-6">
          <div className="text-4xl mb-4">💻</div>
          <h3 className="text-xl font-bold">Interactive Learning</h3>
        </div>
      </div>
    ),
  },
  {
    title: "Industry-Standard Tools",
    description:
      "Master the fundamentals of version control using Git and GitHub. Learn how to manage code efficiently, collaborate on group projects, and track your progress through real-world workflows practiced by industry professionals.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-orange-500 to-yellow-500 text-white rounded-lg">
        <div className="text-center p-6">
          <div className="text-4xl mb-4">🛠️</div>
          <h3 className="text-xl font-bold">Professional Tools</h3>
        </div>
      </div>
    ),
  },
  {
    title: "Project-Based Learning",
    description:
      "Build real-world applications and algorithms as part of your learning journey. From beginner exercises to advanced capstone projects, our curriculum is designed to reinforce theory with practical implementation.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-lg">
        <div className="text-center p-6">
          <div className="text-4xl mb-4">🚀</div>
          <h3 className="text-xl font-bold">Real Projects</h3>
        </div>
      </div>
    ),
  },
];

function WhyChooseUs() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-teal-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-6">
          Why Choose CS Academy?
        </h2>
        <p className="text-gray-800 dark:text-gray-300 text-lg max-w-3xl mx-auto">
          Discover what makes our computer science education program the perfect choice for your learning journey.
        </p>
      </div>
      <StickyScroll content={CSschool} />
    </div>
  );
}

export default WhyChooseUs;
