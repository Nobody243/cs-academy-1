'use client';

import React from 'react';
import { ProtectedRoute } from '@/components/common';
import { Spotlight } from '@/components/ui/Spotlight';
import { 
  MapPin, 
  Mail, 
  Phone, 
  Clock, 
  MessageSquare, 
  Send,
  Users,
  HeadphonesIcon,
  BookOpen,
  Briefcase
} from 'lucide-react';

export default function ContactPage() {
  return (
    <ProtectedRoute>
      <ContactContent />
    </ProtectedRoute>
  );
}

function ContactContent() {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Our Campus',
      content: '123 Tech Street, Silicon Valley, CA 94000',
      subtext: 'Open for campus tours Monday-Friday'
    },
    {
      icon: Mail,
      title: 'Email Us',
      content: 'info@cs-academy.edu',
      subtext: 'We respond within 24 hours'
    },
    {
      icon: Phone,
      title: 'Call Us',
      content: '+1 (555) 123-4567',
      subtext: 'Mon-Fri: 9AM-6PM PST'
    },
    {
      icon: Clock,
      title: 'Office Hours',
      content: 'Monday - Friday: 9AM - 6PM',
      subtext: 'Saturday: 10AM - 4PM'
    }
  ];

  const departments = [
    {
      icon: Users,
      title: 'Admissions Office',
      contact: 'admissions@cs-academy.edu',
      phone: '+1 (555) 123-4567'
    },
    {
      icon: HeadphonesIcon,
      title: 'Student Support',
      contact: 'support@cs-academy.edu',
      phone: '+1 (555) 123-4568'
    },
    {
      icon: BookOpen,
      title: 'Academic Affairs',
      contact: 'academics@cs-academy.edu',
      phone: '+1 (555) 123-4569'
    },
    {
      icon: Briefcase,
      title: 'Career Services',
      contact: 'careers@cs-academy.edu',
      phone: '+1 (555) 123-4570'
    }
  ];

  const faqs = [
    {
      question: 'What are the admission requirements?',
      answer: 'Basic programming knowledge and a high school diploma or equivalent. We also offer preparatory courses for beginners.'
    },
    {
      question: 'Do you offer financial aid?',
      answer: 'Yes, we offer various financial aid options including scholarships, payment plans, and partnerships with financing companies.'
    },
    {
      question: 'What is the job placement rate?',
      answer: 'Our graduates have a 94% job placement rate within 6 months of graduation, with an average starting salary of $75,000.'
    },
    {
      question: 'Can I visit the campus?',
      answer: 'Absolutely! We offer campus tours Monday through Friday. Please contact us to schedule your visit.'
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black/[0.96] antialiased bg-grid-black/[0.02] dark:bg-grid-white/[0.02]">
      <Spotlight
        className="-top-60 -left-40 md:-left-20 md:-top-40"
        fill="teal"
      />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 relative">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Get in <span className="text-teal-500 dark:text-teal-400">Touch</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-neutral-300 max-w-2xl mx-auto mb-8">
            Ready to start your journey in computer science? We are here to help you every step of the way.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="bg-gray-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-gray-200 dark:border-slate-800">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Send us a Message</h2>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-neutral-400 focus:outline-none focus:border-teal-500"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-neutral-400 focus:outline-none focus:border-teal-500"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-neutral-400 focus:outline-none focus:border-teal-500"
                    placeholder="john.doe@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-neutral-400 focus:outline-none focus:border-teal-500"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                    Subject
                  </label>
                  <select className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-teal-500">
                    <option value="">Select a subject</option>
                    <option value="admissions">Admissions Inquiry</option>
                    <option value="courses">Course Information</option>
                    <option value="support">Student Support</option>
                    <option value="careers">Career Services</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                    Message
                  </label>
                  <textarea
                    rows={6}
                    className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-neutral-400 focus:outline-none focus:border-teal-500"
                    placeholder="Tell us about your interests and goals..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Contact Information</h2>
                <div className="grid gap-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start gap-4 p-6 bg-gray-50 dark:bg-slate-900/30 rounded-xl border border-gray-200 dark:border-slate-800">
                      <div className="flex-shrink-0">
                        <info.icon className="w-6 h-6 text-teal-500 dark:text-teal-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{info.title}</h3>
                        <p className="text-gray-600 dark:text-neutral-300 mb-1">{info.content}</p>
                        <p className="text-sm text-gray-500 dark:text-neutral-400">{info.subtext}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Department Contacts */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Department Contacts</h3>
                <div className="grid gap-4">
                  {departments.map((dept, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-slate-900/30 rounded-lg border border-gray-200 dark:border-slate-800">
                      <dept.icon className="w-5 h-5 text-teal-500 dark:text-teal-400" />
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 dark:text-white">{dept.title}</h4>
                        <p className="text-sm text-gray-500 dark:text-neutral-400">{dept.contact}</p>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-neutral-300">{dept.phone}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-100 dark:bg-slate-900/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 dark:text-neutral-300 max-w-2xl mx-auto">
              Find answers to common questions about our programs and admissions process.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="grid gap-6">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-gray-50 dark:bg-slate-900/50 p-6 rounded-xl border border-gray-200 dark:border-slate-800">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-teal-500 dark:text-teal-400" />
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 dark:text-neutral-300">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Map/Location Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Visit Our Campus
            </h2>
            <p className="text-gray-600 dark:text-neutral-300 max-w-2xl mx-auto">
              Located in the heart of Silicon Valley, our state-of-the-art campus is easily accessible and equipped with modern facilities.
            </p>
          </div>
          <div className="bg-gray-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-gray-200 dark:border-slate-800">
            <div className="aspect-w-16 aspect-h-9 bg-gray-200 dark:bg-slate-800 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-teal-500 dark:text-teal-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Interactive Map</h3>
                <p className="text-gray-600 dark:text-neutral-400">Map integration would be implemented here</p>
                <p className="text-sm text-gray-500 dark:text-neutral-500 mt-4">
                  123 Tech Street, Silicon Valley, CA 94000
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
