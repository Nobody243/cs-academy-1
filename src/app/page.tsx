import HeroSection from "@/components/sections/home/HeroSection";
import FeaturedCourses from "@/components/sections/home/FeaturedCourses";
import { Instructors, TestimonialsCards, UpcomingWebinars, WhyChooseUs } from "@/components/sections";
import CallToActionSection from "@/components/sections/home/CallToActionSection";

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative">
        <HeroSection />
      </section>

      {/* Featured Courses */}
      <section className="relative py-8 sm:py-12 md:py-16 lg:py-20">
        <FeaturedCourses />
      </section>

      {/* Why Choose Us */}
      <section className="relative py-8 sm:py-12 md:py-16 lg:py-20 bg-gray-100 dark:bg-slate-900/30">
        <WhyChooseUs />
      </section>

      {/* Testimonials */}
      <section className="relative py-8 sm:py-12 md:py-16 lg:py-20">
        <TestimonialsCards />
      </section>

      {/* Upcoming Webinars */}
      <section className="relative py-8 sm:py-12 md:py-16 lg:py-20 bg-gray-100 dark:bg-slate-900/20">
        <UpcomingWebinars />
      </section>

      {/* Instructors */}
      <section className="relative py-8 sm:py-12 md:py-16 lg:py-20">
        <Instructors />
      </section>

      {/* Call to Action */}
      <CallToActionSection />
    </div>
  );
}
