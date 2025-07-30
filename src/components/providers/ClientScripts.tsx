'use client';

import { useEffect } from 'react';

export default function ClientScripts() {
  useEffect(() => {
    // Scroll to top button functionality
    const scrollButton = document.getElementById('scroll-to-top');
    const loadingIndicator = document.getElementById('loading-indicator');

    const handleScroll = () => {
      if (scrollButton) {
        if (window.scrollY > 500) {
          scrollButton.classList.remove('opacity-0', 'pointer-events-none');
          scrollButton.classList.add('opacity-100');
        } else {
          scrollButton.classList.add('opacity-0', 'pointer-events-none');
          scrollButton.classList.remove('opacity-100');
        }
      }
    };

    const handleScrollToTop = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Intersection Observer for animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
        }
      });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach((el) => observer.observe(el));

    // Event listeners
    window.addEventListener('scroll', handleScroll);
    if (scrollButton) {
      scrollButton.addEventListener('click', handleScrollToTop);
    }

    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href') || '');
        if (target instanceof HTMLElement) {
          const offsetTop = target.offsetTop - 80; // Account for fixed header
          window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        }
      });
    });

    // Page loading animation
    if (loadingIndicator) {
      loadingIndicator.classList.remove('scale-x-0');
      loadingIndicator.classList.add('scale-x-100');
      
      setTimeout(() => {
        loadingIndicator.classList.add('scale-x-0');
        loadingIndicator.classList.remove('scale-x-100');
      }, 500);
    }

    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollButton) {
        scrollButton.removeEventListener('click', handleScrollToTop);
      }
      observer.disconnect();
    };
  }, []);

  return null;
}
