'use client';

import React from 'react';
import { ProtectedRoute } from '@/components/common';
import { Spotlight } from '@/components/ui/Spotlight';
import ContactForm from '@/components/forms/ContactForm';
import { 
  MapPin, 
  Mail, 
  Phone, 
  Clock, 
  MessageSquare,
  Users,
  HeadphonesIcon,
  BookOpen,
  Briefcase
} from 'lucide-react';

export default function ContactPage() {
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
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300">
        <div className="relative">
        <Spotlight
          className="hidden sm:block -top-60 -left-40 md:-left-20 md:-top-40"
          fill="white"
          id="contact-spotlight-desktop"
        />
        <Spotlight
          className="sm:hidden -top-20 -left-10 h-[60vh] w-[120vw]"
          fill="white"
          id="contact-spotlight-mobile"
        />
        
        {/* Hero Section */}
        <section className="pt-20 pb-12 relative">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Get in <span className="text-teal-600 dark:text-teal-400">Touch</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
              Ready to start your journey in computer science? We are here to help you every step of the way.
            </p>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Contact Form */}
              <ContactForm />

              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Contact Information</h2>
                  <div className="grid gap-6">
                    {contactInfo.map((info, index) => (
                      <div key={index} className="flex items-start gap-4 p-6 bg-white dark:bg-slate-800/50 rounded-xl border border-gray-200 dark:border-slate-700">
                        <div className="flex-shrink-0">
                          <info.icon className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{info.title}</h3>
                          <p className="text-gray-600 dark:text-gray-300 mb-1">{info.content}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{info.subtext}</p>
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
                      <div key={index} className="flex items-center gap-4 p-4 bg-white dark:bg-slate-800/50 rounded-lg border border-gray-200 dark:border-slate-700">
                        <dept.icon className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 dark:text-white">{dept.title}</h4>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{dept.contact}</p>
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-300">{dept.phone}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-gray-50 dark:bg-slate-900/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Find answers to common questions about our programs and admissions process.
              </p>
            </div>
            <div className="max-w-4xl mx-auto">
                <div className="grid gap-8 sm:grid-cols-1 xl:grid-cols-2">
                {faqs.map((faq, index) => (
                  <div key={index} className="bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-gray-200 dark:border-slate-700">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                      {faq.question}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">{faq.answer}</p>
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
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Located in the heart of Silicon Valley, our state-of-the-art campus is easily accessible and equipped with modern facilities.
              </p>
            </div>
            <div className="bg-white dark:bg-slate-800/50 p-8 rounded-2xl border border-gray-200 dark:border-slate-700">
              <div className="aspect-w-16 aspect-h-9 bg-gray-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-teal-600 dark:text-teal-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Interactive Map</h3>
                  <p className="text-gray-600 dark:text-gray-300">Map integration would be implemented here</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                    123 Tech Street, Silicon Valley, CA 94000
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        </div>
      </div>
    </ProtectedRoute>
  );
}
