"use client";

import React from "react";
import Link from "next/link";
import { HoverEffect } from "@/components/ui/card-hover-effect";

function UpcomingWebinars() {
  const featuredWebinars = [
    {
      title: "Introduction to System Design",
      description:
        "Learn how to approach and design scalable systems for technical interviews and real-world applications.",
      isFeatured: true,
    },
    {
      title: "Mastering Data Structures & Algorithms",
      description:
        "Strengthen your DSA skills with practical examples and problem-solving techniques used in top tech companies.",
      isFeatured: true,
    },
    {
      title: "Version Control with Git & GitHub",
      description:
        "Understand how to use Git and GitHub for efficient code collaboration and version control.",
      isFeatured: true,
    },
    {
      title: "Web Development Bootcamp",
      description:
        "A comprehensive guide to modern web development using HTML, CSS, JavaScript, and React.",
      isFeatured: true,
    },
    {
      title: "DevOps Fundamentals",
      description:
        "Explore CI/CD pipelines, Docker, Kubernetes, and how DevOps enhances software delivery.",
      isFeatured: true,
    },
    {
      title: "Cracking the Coding Interview",
      description:
        "Ace your next technical interview with expert strategies, mock questions, and live coding demos.",
      isFeatured: true,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-base text-teal-600 dark:text-teal-500 font-semibold tracking-wide uppercase">
          FEATURED WEBINARS
        </h2>
        <p className="mt-6 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
          Elevate Your Computer Science Skills
        </p>
      </div>
      <div className="mt-16">
        <HoverEffect
          items={featuredWebinars.map((webinar) => ({
            title: webinar.title,
            description: webinar.description,
            link: "/",
          }))}
        />
      </div>
      <div className="mt-16 text-center">
        <Link
          href="/courses"
          className="inline-block px-6 py-3 rounded-lg border border-teal-500 bg-transparent text-teal-700 dark:text-teal-400 font-semibold hover:bg-teal-500 hover:text-white dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all duration-200"
        >
          View All Webinars
        </Link>
      </div>
    </div>
  );
}

export default UpcomingWebinars;
