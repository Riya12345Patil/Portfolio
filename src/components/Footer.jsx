import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: '#resume' },
];

export default function Footer() {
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
    <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200/40 dark:border-slate-900 py-12 relative overflow-hidden print:hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left relative z-10">
        
        {/* Branding */}
        <div>
          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, '#home')}
            className="text-xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400"
          >
            RIYA PATIL
          </a>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-2 font-light">
            Software Developer & IT Student
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-4 text-xs font-semibold">
          {QUICK_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Social media links */}
        <div className="flex justify-center md:justify-end space-x-4">
          <a
            href="https://www.linkedin.com/in/riya-patil0906"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all hover:scale-105 shadow-sm"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="w-4.5 h-4.5" />
          </a>
          <a
            href="https://github.com/riya-patil0906"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all hover:scale-105 shadow-sm"
            aria-label="GitHub"
          >
            <FaGithub className="w-4.5 h-4.5" />
          </a>
          <a
            href="mailto:riyadp602@gmail.com"
            className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all hover:scale-105 shadow-sm"
            aria-label="Email"
          >
            <FiMail className="w-4.5 h-4.5" />
          </a>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 mt-8 pt-8 border-t border-slate-200/20 dark:border-slate-900/60 text-center text-xs text-slate-400 dark:text-slate-500 font-light relative z-10">
        &copy; {new Date().getFullYear()} Riya Patil. All Rights Reserved. Built with React & Tailwind CSS.
      </div>
    </footer>
  );
}
