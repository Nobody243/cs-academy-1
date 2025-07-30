'use client';

import Image from 'next/image';
import { ProtectedRoute } from '@/components/common';

export default function InstructorsPage() {
  return (
    <ProtectedRoute>
      <InstructorsContent />
    </ProtectedRoute>
  );
}

function InstructorsContent() {
  const instructors = [
    {
      name: 'Dr. Alex Thompson',
      role: 'Senior Full Stack Developer',
      specialties: ['React', 'Node.js', 'Cloud Architecture'],
      experience: '10+ years',
      education: 'PhD Computer Science, MIT',
      bio: 'Former lead developer at Google with expertise in scalable web applications and cloud computing.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      courses: ['Advanced React Development', 'Full Stack Web Development', 'Cloud Computing'],
    },
    {
      name: 'Prof. Maria Rodriguez',
      role: 'Data Science Lead',
      specialties: ['Machine Learning', 'Python', 'Data Analytics'],
      experience: '12+ years',
      education: 'PhD Data Science, Stanford',
      bio: 'Research scientist and industry consultant specializing in machine learning and AI applications.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b647?w=400&h=400&fit=crop&crop=face',
      courses: ['Data Science Fundamentals', 'Machine Learning', 'Python for Data Analysis'],
    },
    {
      name: 'David Kim',
      role: 'Mobile Development Expert',
      specialties: ['React Native', 'iOS', 'Android'],
      experience: '8+ years',
      education: 'MS Computer Science, UC Berkeley',
      bio: 'Senior mobile developer who has built apps used by millions of users worldwide.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      courses: ['Mobile App Development', 'React Native', 'iOS Development'],
    },
    {
      name: 'Sarah Johnson (DevOps)',
      role: 'DevOps Architect',
      specialties: ['Docker', 'Kubernetes', 'AWS'],
      experience: '9+ years',
      education: 'BS Computer Engineering, CMU',
      bio: 'DevOps expert with extensive experience in containerization and cloud infrastructure.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      courses: ['DevOps Fundamentals', 'Container Technologies', 'Cloud Infrastructure'],
    },
    {
      name: 'Dr. James Wilson',
      role: 'Cybersecurity Specialist',
      specialties: ['Network Security', 'Ethical Hacking', 'Cryptography'],
      experience: '15+ years',
      education: 'PhD Cybersecurity, Georgia Tech',
      bio: 'Former NSA consultant and cybersecurity researcher with expertise in threat analysis.',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face',
      courses: ['Cybersecurity Fundamentals', 'Ethical Hacking', 'Network Security'],
    },
    {
      name: 'Lisa Chen',
      role: 'UI/UX Design Lead',
      specialties: ['User Research', 'Prototyping', 'Design Systems'],
      experience: '7+ years',
      education: 'MFA Design, RISD',
      bio: 'Award-winning designer who has created user experiences for Fortune 500 companies.',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=face',
      courses: ['UI/UX Design', 'User Research', 'Design Thinking'],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-600/20 to-blue-600/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
              Our Expert Instructors
            </span>
          </h1>
          <p className="text-xl text-gray-800 dark:text-gray-300 max-w-3xl mx-auto">
            Learn from industry veterans and renowned academics who bring real-world experience into the classroom.
          </p>
        </div>
      </section>

      {/* Instructors Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {instructors.map((instructor, index) => (
              <div
                key={index}
                className="group bg-white dark:bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-200 dark:border-slate-700 hover:border-teal-500/50 transition-all duration-300 hover:transform hover:scale-105 shadow-lg"
              >
                {/* Profile Image */}
                <div className="relative w-24 h-24 mx-auto mb-6">
                  <Image
                    src={instructor.image}
                    alt={instructor.name}
                    width={96}
                    height={96}
                    className="rounded-full object-cover border-2 border-teal-500/20 group-hover:border-teal-500 transition-colors"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-teal-600/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                {/* Name and Role */}
                <div className="text-center mb-4">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{instructor.name}</h3>
                  <p className="text-teal-600 dark:text-teal-400 font-medium">{instructor.role}</p>
                </div>

                {/* Education and Experience */}
                <div className="mb-4 space-y-2">
                  <div className="flex items-center text-sm">
                    <svg className="w-4 h-4 text-gray-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                    </svg>
                    <span className="text-gray-700 dark:text-gray-400">{instructor.education}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <svg className="w-4 h-4 text-gray-600 dark:text-gray-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700 dark:text-gray-400">{instructor.experience} experience</span>
                  </div>
                </div>

                {/* Specialties */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-300 mb-2">Specialties:</h4>
                  <div className="flex flex-wrap gap-2">
                    {instructor.specialties.map((specialty, idx) => (
                      <span
                        key={idx}
                        className="bg-teal-100 dark:bg-teal-600/20 text-teal-700 dark:text-teal-300 px-2 py-1 rounded-full text-xs"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bio */}
                <p className="text-gray-700 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                  {instructor.bio}
                </p>

                {/* Courses */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-300 mb-2">Courses:</h4>
                  <ul className="text-xs text-gray-700 dark:text-gray-400 space-y-1">
                    {instructor.courses.map((course, idx) => (
                      <li key={idx} className="flex items-center">
                        <svg className="w-3 h-3 text-teal-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <button className="w-full bg-gradient-to-r from-teal-50 to-blue-50 dark:from-teal-600/20 dark:to-blue-600/20 hover:from-teal-600 hover:to-blue-600 text-teal-700 hover:text-white dark:text-white border border-teal-200 dark:border-teal-500/30 hover:border-transparent px-4 py-2 rounded-lg transition-all duration-300 text-sm font-medium">
                  View Courses
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-100 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
              Why Our Instructors Stand Out
            </h2>
            <p className="text-lg text-gray-800 dark:text-gray-300 max-w-3xl mx-auto">
              Our faculty combines academic excellence with industry experience to provide unparalleled education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: '15+', label: 'Years Avg. Experience' },
              { number: '50+', label: 'Industry Certifications' },
              { number: '95%', label: 'Student Satisfaction' },
              { number: '100+', label: 'Companies Represented' },
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-white dark:bg-slate-800/50 rounded-lg border border-gray-200 dark:border-slate-700 hover:border-teal-500 dark:hover:border-teal-500 transition-all duration-300 shadow-lg">
                <div className="text-3xl font-bold text-teal-600 dark:text-teal-400 mb-2">{stat.number}</div>
                <div className="text-gray-700 dark:text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-teal-600/20 to-blue-600/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">
            <span className="bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
              Ready to Learn from the Best?
            </span>
          </h2>
          <p className="text-lg text-gray-800 dark:text-gray-300 mb-8">
            Join our programs and get mentored by industry leaders who are passionate about your success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300">
              Explore Courses
            </button>
            <button className="border border-gray-400 dark:border-gray-600 hover:border-teal-500 text-gray-800 dark:text-gray-300 hover:text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300">
              Meet the Team
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
