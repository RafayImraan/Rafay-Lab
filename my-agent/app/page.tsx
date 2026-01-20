'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';
import useEmblaCarousel from 'embla-carousel-react';
import ContactForm from '@/components/contactform';
import Newsletter from '@/components/newsletter';
import ScrollProgress from '@/components/scrollprogress';
import CursorFollower from '@/components/cursorfollower';
import BackToTop from '@/components/backtotop';
import Stats from '@/components/stats';
import Pricing from '@/components/pricing';
import FAQ from '@/components/FAQ';

export default function Page() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const { scrollYProgress } = useScroll();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  // Parallax effects
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  useEffect(() => {
    setMounted(true);
    
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const menuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const onToggle = () => {
      if (!mobileMenu || !menuBtn) return;
      const willOpen = mobileMenu.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', String(!willOpen));
    };
    menuBtn?.addEventListener('click', onToggle);
    mobileMenu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      if (!mobileMenu.classList.contains('hidden')) mobileMenu.classList.add('hidden');
      menuBtn?.setAttribute('aria-expanded', 'false');
    }));

    const animated = Array.from(document.querySelectorAll('[data-animate]'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target as Element);
        }
      });
    }, { threshold: 0.15 });
    animated.forEach(el => io.observe(el));

    // Testimonial carousel auto-scroll
    if (emblaApi) {
      const interval = setInterval(() => {
        emblaApi.scrollNext();
      }, 5000);
      
      emblaApi.on('select', () => {
        setSelectedIndex(emblaApi.selectedScrollSnap());
      });

      return () => {
        clearInterval(interval);
        menuBtn?.removeEventListener('click', onToggle);
        animated.forEach(el => io.unobserve(el));
        io.disconnect();
      };
    }
  }, [emblaApi]);

  const portfolioItems = [
    { id: 1, title: 'Website Redesign', category: 'Web Design', img: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?q=80&w=1200&auto=format&fit=crop' },
    { id: 2, title: 'E-Commerce Site', category: 'Web Development', img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop' },
    { id: 3, title: 'Logo & Branding', category: 'Graphic Design', img: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=1200&auto=format&fit=crop' },
    { id: 4, title: 'Landing Page', category: 'Web Design', img: '/images/photo1768483861.jpg' },
    { id: 5, title: 'Mobile App Design', category: 'UI/UX', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=1200&auto=format&fit=crop' },
    { id: 6, title: 'SaaS Dashboard UI', category: 'Web Development', img: '/images/photo1768483860.jpg' }
  ];

  const testimonials = [
    { 
      name: 'Alex Brown', 
      role: 'Founder, Fintech Co.', 
      text: 'Delivered beyond expectations. The new site is fast, beautiful, and already converting better.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      rating: 5
    },
    { 
      name: 'Julia Lee', 
      role: 'Marketing Lead, Retailer', 
      text: 'Creative, communicative, and super efficient. Our brand finally feels cohesive online.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      rating: 5
    },
    { 
      name: 'Ravi Mehta', 
      role: 'COO, SaaS Startup', 
      text: 'SEO impact was immediate. We saw ranking improvements and more qualified leads.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      rating: 5
    }
  ];

  const [filterCategory, setFilterCategory] = useState('All');
  const categories = ['All', 'Web Design', 'Web Development', 'Graphic Design', 'UI/UX'];
  
  const filteredPortfolio = filterCategory === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === filterCategory);

  if (!mounted) return null;

  return (
    <>
      <style jsx global>{`
        :root {
          --primary: #1F3A8A;
          --accent: #10B981;
          --text: #111827;
          --text-secondary: #6B7280;
          --bg: #F9FAFB;
          --white: #FFFFFF;
          --border: #E5E7EB;
          --footer: #111827;
          --footer-muted: #D1D5DB;
        }
        .dark {
          --primary: #3B82F6;
          --accent: #10B981;
          --text: #F9FAFB;
          --text-secondary: #D1D5DB;
          --bg: #111827;
          --white: #1F2937;
          --border: #374151;
          --footer: #030712;
          --footer-muted: #9CA3AF;
        }
        html {
          scroll-behavior: smooth;
        }
        body {
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial;
          cursor: none;
        }
        @media (max-width: 768px) {
          body {
            cursor: auto;
          }
        }
        .focus-ring:focus-visible {
          outline: 3px solid var(--accent);
          outline-offset: 2px;
        }
        .card {
          transition: transform .3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow .3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .card:hover {
          transform: translateY(-8px) scale(1.02);
        }
        [data-animate] {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity .8s cubic-bezier(0.4, 0, 0.2, 1), transform .8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        [data-animate].in {
          opacity: 1;
          transform: none;
        }
        .pf-overlay {
          transition: opacity .4s cubic-bezier(0.4, 0, 0.2, 1), transform .4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .group:hover .pf-overlay {
          opacity: 1;
          transform: translateY(0);
        }
        .link-underline:hover {
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-color: var(--primary);
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 8s ease infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .floating {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>

      <ScrollProgress />
      <CursorFollower />
      <BackToTop />

      <a href="#main" className="sr-only focus:not-sr-only focus:fixed top-6 left-6 z-[60] bg-white dark:bg-gray-800 text-[var(--text)] px-3 py-2 rounded focus-ring">
        Skip to content
      </a>

      {/* Header / Navigation */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-[var(--border)]" 
        role="banner"
      >
        <div className="mx-auto max-w-[1200px] px-6 h-[72px] grid grid-cols-12 items-center">
          <a href="#home" className="col-span-6 sm:col-span-3 flex items-center gap-3 group" aria-label="NextDigital Home">
            <motion.span 
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="inline-flex h-9 w-9 items-center justify-center rounded bg-gradient-to-br from-[var(--primary)] to-blue-600 text-white shadow-lg"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5" aria-hidden="true">
                <path d="M12 3l7 4v6c0 5-3.5 8-7 10-3.5-2-7-5-7-10V7l7-4z" />
              </svg>
            </motion.span>
            <span className="text-[16px] font-semibold text-[var(--text)] group-hover:text-[var(--primary)] transition-colors">NextDigital</span>
          </a>
          <nav className="hidden md:flex col-span-6 items-center justify-center gap-8" aria-label="Primary">
            {['Home', 'Services', 'Portfolio', 'Pricing', 'About', 'Contact'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-[16px] font-medium text-[var(--text)]/80 hover:text-[var(--primary)] link-underline focus-ring transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </nav>
          <div className="hidden md:flex col-span-3 items-center justify-end gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus-ring"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </motion.button>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="inline-flex items-center rounded-[8px] bg-gradient-to-r from-[var(--primary)] to-blue-600 text-white px-5 py-2 text-[16px] font-semibold shadow-lg hover:shadow-xl transition-all focus-ring"
              aria-label="Get a Quote"
            >
              Get a Quote
            </motion.a>
          </div>
          <button id="mobileMenuBtn" className="md:hidden col-span-6 sm:col-span-9 justify-self-end inline-flex items-center justify-center h-10 w-10 rounded border border-[var(--border)] bg-white dark:bg-gray-800 text-[var(--text)] focus-ring" aria-label="Open menu" aria-controls="mobileMenu" aria-expanded="false">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          </button>
        </div>
        <div id="mobileMenu" className="md:hidden hidden border-t border-[var(--border)] bg-white dark:bg-gray-900" role="dialog" aria-label="Mobile Menu">
          <div className="mx-auto max-w-[1200px] px-6 py-4 flex flex-col gap-3">
            {['Home', 'Services', 'Portfolio', 'Pricing', 'About', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="py-2 text-[16px] text-[var(--text)]/90 hover:text-[var(--primary)] link-underline focus-ring">{item}</a>
            ))}
            <a href="#contact" className="mt-1 inline-flex items-center justify-center rounded-[8px] bg-gradient-to-r from-[var(--primary)] to-blue-600 text-white px-5 py-2 text-[16px] font-semibold shadow-lg focus-ring">Get a Quote</a>
          </div>
        </div>
      </motion.header>

      <main id="main" role="main">
        {/* Hero Section with Parallax */}
        <section id="home" className="relative py-32 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute top-40 right-20 w-96 h-96 bg-purple-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="absolute bottom-20 left-1/4 w-64 h-64 bg-pink-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          </div>
          
          <motion.div 
            style={{ y: heroY, opacity: heroOpacity }}
            className="mx-auto max-w-[1200px] px-6 relative z-10"
          >
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400 text-sm font-medium mb-6"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                Available for new projects
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-[56px] md:text-[72px] leading-tight font-bold text-[var(--text)] mb-6"
              >
                Build, Design & Grow
                <br />
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
                  Your Online Presence
                </span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mt-6 text-[18px] text-[var(--text-secondary)] max-w-2xl mx-auto"
              >
                Expert Web Design, Development, SEO & Branding Services
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <motion.a
                  whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
                  whileTap={{ scale: 0.95 }}
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-[12px] bg-gradient-to-r from-[var(--primary)] to-blue-600 text-white px-8 py-4 text-[18px] font-semibold shadow-xl hover:shadow-2xl transition-all focus-ring"
                >
                  Get a Free Quote
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-2 h-5 w-5">
                    <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#portfolio"
                  className="inline-flex items-center justify-center rounded-[12px] border-2 border-[var(--primary)] text-[var(--primary)] px-8 py-4 text-[18px] font-semibold shadow-lg hover:bg-[var(--primary)] hover:text-white transition-all focus-ring"
                >
                  View Portfolio
                </motion.a>
              </motion.div>

              {/* Trust Badges */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="mt-16 flex flex-wrap items-center justify-center gap-8 text-[var(--text-secondary)]"
              >
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                  <span className="font-medium">5.0 Rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="font-medium">150+ Projects</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"/>
                  </svg>
                  <span className="font-medium">50+ Team Members</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Floating Elements */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-10 right-10 w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl opacity-20 blur-xl"
          />
        </section>

        {/* Stats Section */}
        <Stats />

        {/* Services Section */}
        <section id="services" className="py-24 bg-white dark:bg-gray-900">
          <div className="mx-auto max-w-[1200px] px-6" data-animate>
            <motion.header
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-[40px] md:text-[48px] font-bold text-[var(--text)] text-center mb-4">My Services</h2>
              <p className="text-center text-[var(--text-secondary)] max-w-2xl mx-auto mb-12">
                Comprehensive digital solutions tailored to elevate your brand
              </p>
            </motion.header>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { 
                  title: 'Web Design', 
                  icon: 'M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H8l-5 3V6z',
                  desc: 'Beautiful, user-centric designs that captivate and convert',
                  color: 'from-blue-500 to-cyan-500'
                },
                { 
                  title: 'Web Development', 
                  icon: 'M8 7l-5 5 5 5M16 7l5 5-5 5M13 5l-2 14',
                  desc: 'Robust, scalable solutions built with cutting-edge technology',
                  color: 'from-purple-500 to-pink-500'
                },
                { 
                  title: 'Graphic Design', 
                  icon: 'M2 22l7-3 9-9a3 3 0 0 0-4.24-4.24L4.76 14 2 22zM14.5 5.5l4 4',
                  desc: 'Creative visual identity that makes your brand unforgettable',
                  color: 'from-orange-500 to-red-500'
                },
                { 
                  title: 'SEO Services', 
                  icon: 'M21 21l-4.35-4.35M10 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16z',
                  desc: 'Top rankings guaranteed with data-driven strategies',
                  color: 'from-green-500 to-teal-500'
                }
              ].map((service, index) => (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="card group rounded-[16px] bg-white dark:bg-gray-800 border border-[var(--border)] shadow-lg hover:shadow-2xl p-8 relative overflow-hidden"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`h-16 w-16 rounded-xl bg-gradient-to-br ${service.color} text-white inline-flex items-center justify-center mb-6 shadow-lg`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
                      <path d={service.icon} strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </motion.div>
                  <h3 className="text-[26px] font-bold text-[var(--text)] mb-3">{service.title}</h3>
                  <p className="text-[var(--text-secondary)] mb-6">{service.desc}</p>
                  <motion.a
                    whileHover={{ x: 5 }}
                    href="#contact"
                    className="inline-flex items-center gap-2 text-[16px] font-semibold text-[var(--primary)] group-hover:gap-3 transition-all focus-ring"
                  >
                    Learn More
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                      <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </motion.a>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio Section with Filters */}
        <section id="portfolio" className="py-24 bg-gray-50 dark:bg-gray-800">
          <div className="mx-auto max-w-[1200px] px-6" data-animate>
            <motion.header
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-[40px] md:text-[48px] font-bold text-[var(--text)] text-center mb-4">Portfolio</h2>
              <p className="text-center text-[var(--text-secondary)] max-w-2xl mx-auto mb-8">
                Showcasing successful projects that transformed businesses
              </p>
            </motion.header>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((category) => (
                <motion.button
                  key={category}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setFilterCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-all ${
                    filterCategory === category
                      ? 'bg-[var(--primary)] text-white shadow-lg'
                      : 'bg-white dark:bg-gray-700 text-[var(--text)] hover:bg-gray-100 dark:hover:bg-gray-600'
                  }`}
                >
                  {category}
                </motion.button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div 
                key={filterCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filteredPortfolio.map((item, index) => (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ y: -10 }}
                    className="group relative overflow-hidden rounded-[16px] border border-[var(--border)] bg-white dark:bg-gray-700 shadow-lg hover:shadow-2xl cursor-pointer"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={item.img}
                        alt={`${item.title} thumbnail`}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      className="pf-overlay absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end p-6 opacity-0"
                    >
                      <span className="text-sm text-blue-300 mb-2">{item.category}</span>
                      <h3 className="text-[24px] font-bold text-white mb-2">{item.title}</h3>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        className="self-start px-4 py-2 bg-white text-gray-900 rounded-lg font-medium text-sm"
                      >
                        View Project
                      </motion.button>
                    </motion.div>
                  </motion.article>
                ))}
              </motion.div>
            </AnimatePresence>

            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-12 flex justify-center"
            >
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#portfolio"
                className="inline-flex items-center justify-center rounded-[12px] border-2 border-[var(--primary)] text-[var(--primary)] px-8 py-3 text-[18px] font-semibold shadow-lg hover:bg-[var(--primary)] hover:text-white transition-all focus-ring"
              >
                View Full Portfolio
              </motion.a>
            </motion.div>
          </div>
        </section>

        {/* Testimonials Carousel */}
        <section id="testimonials" className="py-24 bg-white dark:bg-gray-900">
          <div className="mx-auto max-w-[1200px] px-6" data-animate>
            <motion.header
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-[40px] md:text-[48px] font-bold text-[var(--text)] text-center mb-4">Client Testimonials</h2>
              <p className="text-center text-[var(--text-secondary)] max-w-2xl mx-auto mb-12">
                Hear what our satisfied clients have to say
              </p>
            </motion.header>

            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex gap-6">
                {testimonials.map((testimonial, index) => (
                  <motion.article
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex-[0_0_100%] md:flex-[0_0_calc(50%-12px)] lg:flex-[0_0_calc(33.333%-16px)] rounded-[16px] border border-[var(--border)] bg-gray-50 dark:bg-gray-800 p-8 shadow-lg"
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        width={60}
                        height={60}
                        className="rounded-full"
                      />
                      <div>
                        <p className="text-[18px] font-bold text-[var(--text)]">{testimonial.name}</p>
                        <p className="text-[14px] text-[var(--text-secondary)]">{testimonial.role}</p>
                        <div className="flex gap-1 mt-1">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <span key={i} className="text-yellow-400">★</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-[var(--text-secondary)] leading-relaxed">&quot;{testimonial.text}&quot;</p>
                  </motion.article>
                ))}
              </div>
            </div>

            {/* Carousel Indicators */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => emblaApi?.scrollTo(index)}
                  className={`h-2 rounded-full transition-all ${
                    selectedIndex === index ? 'w-8 bg-[var(--primary)]' : 'w-2 bg-gray-300 dark:bg-gray-600'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <Pricing />

        {/* FAQ Section */}
        <FAQ />

        {/* About Section */}
        <section id="about" className="py-24 bg-white dark:bg-gray-900">
          <div className="mx-auto max-w-[1200px] px-6" data-animate>
            <motion.header
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-[40px] md:text-[48px] font-bold text-[var(--text)] text-center mb-16">About Me</h2>
            </motion.header>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="relative w-full max-w-md mx-auto">
                  <Image
                    src="/rafay picture.jpeg"
                    alt="Profile photo"
                    width={400}
                    height={400}
                    className="rounded-[24px] shadow-2xl"
                  />
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-[24px] -z-10 blur-2xl opacity-50" />
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-[18px] text-[var(--text-secondary)] mb-8 leading-relaxed">
                  I design and build high-quality, responsive digital experiences with a focus on performance, accessibility, and measurable growth.
                </p>
                <ul className="space-y-4">
                  {[
                    { icon: 'M20 6 9 17l-5-5', text: '5+ Years Experience' },
                    { icon: 'M4 7h16M4 12h10M4 17h7', text: 'Skilled in React, Next.js & SEO' },
                    { icon: 'M12 2l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-7z', text: 'Certified Web Specialist' },
                    { icon: 'M12 21s-6-4.35-6-10a6 6 0 0 1 12 0c0 5.65-6 10-6 10z', text: 'Passionate about digital success' }
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                          <path d={item.icon} strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                      <span className="text-[18px] font-medium text-[var(--text)]">{item.text}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact Section with Enhanced Form */}
        <section id="contact" className="py-24 bg-gray-50 dark:bg-gray-800">
          <div className="mx-auto max-w-[1200px] px-6" data-animate>
            <motion.header
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-[40px] md:text-[48px] font-bold text-[var(--text)] text-center mb-4">Get In Touch</h2>
              <p className="text-center text-[var(--text-secondary)] max-w-2xl mx-auto mb-12">
                Let&apos;s discuss your next project
              </p>
            </motion.header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                {[
                  { icon: 'M4 6h16v12H4z M4 7l8 6 8-6', title: 'Email', value: 'aburafayyy@gmail.com', href: 'mailto:aburafayyy@gmail.com' },
                  { icon: 'M12 22a9 9 0 1 1 0-18 9 9 0 0 1 0 18z M7.5 18l.8-3a6.5 6.5 0 1 1 2.7 2.7l-3 .8z', title: 'WhatsApp', value: 'Chat Now', href: 'https://wa.me/1234567890' },
                  { icon: 'M8 2v4M16 2v4M4 9h16', title: 'Schedule', value: 'Book a Meeting', href: 'https://cal.com/' }
                ].map((contact, index) => (
                  <motion.a
                    key={index}
                    whileHover={{ scale: 1.02, x: 5 }}
                    href={contact.href}
                    target={contact.href.startsWith('http') ? '_blank' : undefined}
                    rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-4 p-6 rounded-[16px] border border-[var(--border)] bg-white dark:bg-gray-900 hover:shadow-lg transition-all"
                  >
                    <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center flex-shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
                        <path d={contact.icon} strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-[20px] font-bold text-[var(--text)] mb-1">{contact.title}</h3>
                      <p className="text-[var(--text-secondary)]">{contact.value}</p>
                    </div>
                  </motion.a>
                ))}
              </motion.div>

              <ContactForm />
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-24 bg-white dark:bg-gray-900">
          <div className="mx-auto max-w-[1200px] px-6">
            <Newsletter />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] bg-[var(--footer)] text-[var(--footer-muted)]">
        <div className="mx-auto max-w-[1200px] px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded bg-gradient-to-br from-[var(--primary)] to-blue-600 text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
                    <path d="M12 3l7 4v6c0 5-3.5 8-7 10-3.5-2-7-5-7-10V7l7-4z"/>
                  </svg>
                </span>
                <span className="text-[20px] font-bold text-white">NextDigital</span>
              </div>
              <p className="text-[14px] mb-4">Designing and building modern web experiences.</p>
              <p className="text-[12px]">© <span id="year"></span> NextDigital. All rights reserved.</p>
            </div>
            <nav>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-[14px]">
                {['Home', 'Services', 'Portfolio', 'Pricing', 'About', 'Contact'].map(item => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="hover:text-white transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h4 className="text-white font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-3">
                {[
                  { name: 'LinkedIn', path: 'M6.94 21H3.56V8.62h3.38V21zM5.25 7.05c-1.05 0-1.88-.86-1.88-1.92S4.2 3.2 5.25 3.2c1.04 0 1.88.86 1.88 1.93 0 1.06-.84 1.92-1.88 1.92zM21 21h-3.38v-6.39c0-1.52-.03-3.48-2.12-3.48-2.12 0-2.44 1.66-2.44 3.37V21H9.69V8.62h3.25v1.69h.05c.45-.85 1.55-1.74 3.2-1.74 3.42 0 4.05 2.25 4.05 5.18V21z' },
                  { name: 'GitHub', path: 'M12 .5A11.5 11.5 0 0 0 .5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.36-1.3-1.73-1.3-1.73-1.06-.73.08-.72.08-.72 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.39.97.1-.76.4-1.27.73-1.56-2.55-.29-5.23-1.28-5.23-5.71 0-1.26.45-2.3 1.2-3.12-.12-.3-.52-1.52.11-3.18 0 0 .98-.31 3.2 1.19a11.1 11.1 0 0 1 5.83 0c2.22-1.5 3.2-1.19 3.2-1.19.63 1.66.23 2.88.11 3.18.75.82 1.2 1.86 1.2 3.12 0 4.44-2.69 5.42-5.25 5.71.41.36.78 1.09.78 2.2v3.26c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z' },
                  { name: 'Twitter', path: 'M22 5.92c-.77.34-1.6.57-2.46.67a4.27 4.27 0 0 0 1.87-2.36 8.47 8.47 0 0 1-2.7 1.03 4.24 4.24 0 0 0-7.23 3.87 12.03 12.03 0 0 1-8.73-4.43 4.24 4.24 0 0 0 1.31 5.66c-.65-.02-1.27-.2-1.81-.5v.05c0 2.06 1.47 3.78 3.42 4.17-.36.1-.75.16-1.14.16-.28 0-.55-.03-.82-.08.56 1.74 2.17 3 4.08 3.04A8.51 8.51 0 0 1 2 19.54 12.01 12.01 0 0 0 8.29 21c7.55 0 11.68-6.26 11.68-11.7 0-.18 0-.36-.01-.53A8.4 8.4 0 0 0 22 5.92z' }
                ].map(social => (
                  <motion.a
                    key={social.name}
                    whileHover={{ scale: 1.1, y: -2 }}
                    href="#"
                    className="h-10 w-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors"
                    aria-label={social.name}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                      <path d={social.path}/>
                    </svg>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating CTA */}
      <motion.a
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href="#contact"
        className="fixed bottom-8 right-8 z-50 h-16 w-16 rounded-full bg-gradient-to-r from-[var(--primary)] to-blue-600 text-white shadow-2xl flex items-center justify-center hover:shadow-3xl transition-all"
        aria-label="Contact us"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-7 w-7">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.a>
    </>
  );
}