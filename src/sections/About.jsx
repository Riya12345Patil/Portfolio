import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';

// Custom Animated Counter component
function AnimatedCounter({ value, duration = 1.5, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseFloat(value);
    if (isNaN(end)) return;

    const totalSteps = 50;
    const stepTime = (duration * 1000) / totalSteps;
    const increment = end / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        // Handle decimals if the input value has decimals
        if (value.toString().includes('.')) {
          setCount(parseFloat(start.toFixed(1)));
        } else {
          setCount(Math.floor(start));
        }
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const stats = [
    { value: '93.4', suffix: '%', label: 'SSC Score' },
    { value: '88.0', suffix: '%', label: 'Diploma Aggregate' },
    { value: '5', suffix: '+', label: 'Academic Projects' },
    { value: '1', suffix: '', label: 'Internship Completed' },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Decorative light ambient backgrounds */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-indigo-500/5 dark:bg-indigo-500/5 rounded-full blur-3xl -translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionTitle
          badge="About Me"
          title="My Background & Passion"
          subtitle="Enthusiastic developer committed to technical excellence and user-friendly digital products."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Detailed Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="glass-panel p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/60 shadow-lg bg-slate-50/50 dark:bg-slate-900/30">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">
                Aspiring Full Stack Engineer
              </h3>
              
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-light mb-4">
                I am currently pursuing my <strong>B.Tech in Information Technology</strong> at <strong>Pillai HOC College of Engineering and Technology</strong>. I completed my <strong>Diploma in Computer Technology</strong> from <strong>Government Polytechnic Pen</strong> with an aggregate of <strong>88%</strong> and SSC from <strong>A.T. Patil Vidyalaya Washi</strong> with <strong>93.40%</strong>.
              </p>
              
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                I am passionate about software engineering, web architectures, and crafting intuitive, responsive interfaces. I enjoy studying modern technical architectures, learning new stacks, and building functional applications that solve real-world problems.
              </p>
            </div>
          </motion.div>

          {/* Right: Grid of counters */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 grid grid-cols-2 gap-6"
          >
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center group border border-slate-200/50 dark:border-slate-800/40"
              >
                <div className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs md:text-sm font-semibold text-slate-500 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
export { AnimatedCounter };
