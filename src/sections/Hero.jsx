import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';
import { useTypewriter } from '../hooks/useTypewriter';

export default function Hero() {
  const roles = ['Software Developer', 'IT Student', 'Aspiring Full Stack Developer'];
  const typedRole = useTypewriter(roles, 100, 50, 2000);

  const handleScrollTo = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const targetRect = target.getBoundingClientRect().top;
      const targetPosition = targetRect - bodyRect;
      const offsetPosition = targetPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-gradient-premium"
    >
      {/* Decorative background blobs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-blue-400/20 dark:bg-blue-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-purple-400/20 dark:bg-purple-600/10 rounded-full blur-3xl" />
      
      {/* Background grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: Content */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-indigo-600 dark:text-indigo-400 font-semibold tracking-wider text-base md:text-lg mb-2"
          >
            Hi, I'm
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-800 dark:text-white mb-4"
          >
            RIYA PATIL
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="h-10 md:h-12 flex items-center justify-center lg:justify-start mb-6"
          >
            <span className="text-xl md:text-2xl lg:text-3xl font-medium text-slate-600 dark:text-slate-300">
              {typedRole}
            </span>
            <span className="inline-block w-[3px] h-6 md:h-8 ml-1 bg-indigo-600 dark:bg-indigo-400 animate-pulse" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="max-w-xl text-base md:text-lg text-slate-500 dark:text-slate-400 leading-relaxed font-light mb-8 mx-auto lg:mx-0"
          >
            Enthusiastic and detail-oriented software developer with a strong foundation in Java, SQL, and modern web development. Pursuing B.Tech in Information Technology and passionate about building user-centric projects.
          </motion.p>

          {/* Social Icons & Call To Actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8"
          >
            <a
              href="#resume"
              onClick={(e) => handleScrollTo(e, '#resume')}
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-105 active:scale-95 transition-all text-center font-medium"
            >
              Download Resume
            </a>
            
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="w-full sm:w-auto px-8 py-3.5 bg-white dark:bg-slate-900 text-slate-800 dark:text-white rounded-xl shadow-md border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-105 active:scale-95 transition-all text-center font-medium"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex justify-center lg:justify-start space-x-6"
          >
            <a
              href="https://www.linkedin.com/in/riya-patil0906"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:scale-110 rounded-xl transition-all shadow-sm"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/Riya12345Patil"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:scale-110 rounded-xl transition-all shadow-sm"
              aria-label="GitHub"
            >
              <FaGithub className="w-5 h-5" />
            </a>
            <a
              href="mailto:riyadp602@gmail.com"
              className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:scale-110 rounded-xl transition-all shadow-sm"
              aria-label="Email"
            >
              <FiMail className="w-5 h-5" />
            </a>
          </motion.div>
        </div>

        {/* Right Side: Profile Picture frame */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96"
          >
            {/* Glowing border rings */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-20 dark:opacity-30 blur-xl animate-pulse-slow" />
            
            {/* Outer animated border ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 15, ease: 'linear' }}
              className="absolute -inset-4 rounded-full border border-dashed border-indigo-500/40 dark:border-indigo-400/30"
            />
            
            {/* Main glass frame */}
            <div className="absolute inset-0 rounded-full border-2 border-white/20 dark:border-slate-800/80 overflow-hidden shadow-2xl p-2.5 bg-white/10 dark:bg-slate-900/30 backdrop-blur-sm">
              <img
                src="/profile.png"
                alt="Riya Patil Portrait"
                className="w-full h-full object-cover rounded-full select-none"
              />
            </div>

            {/* Interactive floating badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="absolute -top-4 -right-4 px-4 py-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-2xl shadow-lg flex items-center space-x-2 text-xs font-semibold text-slate-800 dark:text-slate-200"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>B.Tech Student</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, delay: 2, ease: 'easeInOut' }}
              className="absolute -bottom-2 -left-4 px-4 py-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-2xl shadow-lg flex items-center space-x-2 text-xs font-semibold text-slate-800 dark:text-slate-200"
            >
              <span className="text-indigo-500">💻</span>
              <span>Java Developer</span>
            </motion.div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
