'use client'
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { TestimonialBackground } from "@/components/shared/TestimonialBackground";

const csCourseTestimonials = [
  {
    quote:
      "This CS course website made learning algorithms and data structures actually enjoyable. The visual explanations are a game-changer.",
    name: "Ayesha Khan",
    title: "Computer Science Student",
  },
  {
    quote:
      "Thanks to the interactive lessons and consistent practice problems, I finally cleared my coding interviews. Can’t recommend it enough!",
    name: "Rahim Ali",
    title: "Software Engineer",
  },
  {
    quote:
      "The structured roadmap from basics to advanced topics helped me transition into web development smoothly. It’s like having a mentor by your side.",
    name: "Zainab Ahmed",
    title: "Frontend Developer",
  },
  {
    quote:
      "I love how updated and practical the content is. From system design to Git, everything is covered with real-world context and relevant, hands-on examples.",
    name: "Bilal Hussain",
    title: "Full-Stack Developer",
  },
  {
    quote:
      "This platform gave me clarity on core CS concepts I always struggled with. The quizzes and projects keep me motivated to learn more.",
    name: "Fatima Raza",
    title: "CS Undergraduate",
  },
];

function CSCourseTestimonials() {
  return (
    <TestimonialBackground>
      <div className="h-[40rem] w-full relative flex flex-col items-center justify-center overflow-hidden py-16">
        <h2 className="text-3xl font-bold text-center mb-20 z-20">Student Voices: Real Results from Real Learners</h2>
        <div className="flex justify-center w-full overflow-hidden px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-6xl">
            <InfiniteMovingCards
              items={csCourseTestimonials}
              direction="right"
              speed="normal"
            />
          </div>
        </div>
      </div>
    </TestimonialBackground>
  );
}

export default CSCourseTestimonials;
