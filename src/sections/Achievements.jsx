import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiCheckCircle, FiHeart, FiTrendingUp } from 'react-icons/fi';
import confetti from 'canvas-confetti';
import SectionTitle from '../components/SectionTitle';

export default function Achievements() {
  const achievementsList = [
    {
      title: 'Diploma in Computer Technology',
      highlight: 'Aggregate: 88%',
      description: 'Awarded Diploma from Government Polytechnic Pen, focusing on key computer engineering fundamentals.',
      icon: <FiAward className="w-6 h-6 text-indigo-500" />
    },
    {
      title: 'Secondary School Certification (SSC)',
      highlight: 'Percentage: 93.40%',
      description: 'Completed schooling with distinguished honors and high placement scores.',
      icon: <FiTrendingUp className="w-6 h-6 text-emerald-500" />
    },
    {
      title: 'Web Development Internship',
      highlight: 'Parigh Technology',
      description: 'Completed rigorous 1-month practical developer internship program.',
      icon: <FiCheckCircle className="w-6 h-6 text-blue-500" />
    },
    {
      title: 'Academic Projects Directory',
      highlight: 'Full Lifecycle Deployment',
      description: 'Engineered web platforms and database integrations answering real-world briefs.',
      icon: <FiCheckCircle className="w-6 h-6 text-purple-500" />
    },
    {
      title: 'B.Tech in Information Technology',
      highlight: 'Active Pursual',
      description: 'Currently building advanced skills in networking, systems integration, and full-stack software development.',
      icon: <FiHeart className="w-6 h-6 text-pink-500" />
    }
  ];

  const handleConfetti = (e) => {
    // Elegant confetti explosion
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 80,
      spread: 60,
      origin: { x, y },
      colors: ['#6366f1', '#a855f7', '#3b82f6', '#10b981'],
      disableForReducedMotion: true
    });
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.4, type: 'spring', stiffness: 100 }
    }
  };

  return (
    <section id="achievements" className="py-20 bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionTitle
          badge="Achievements"
          title="Key Milestones"
          subtitle="A listing of my key academic achievements and project-building milestones. Click on any card to celebrate!"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {achievementsList.map((ach, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              onClick={handleConfetti}
              className="glass-card p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/40 bg-slate-50/50 dark:bg-slate-900/10 cursor-pointer active:scale-98 select-none"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 rounded-xl shadow-sm">
                  {ach.icon}
                </div>
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-2xs font-semibold uppercase tracking-wider bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/10">
                    {ach.highlight}
                  </span>
                </div>
              </div>

              <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {ach.title}
              </h4>
              
              <p className="text-sm font-light text-slate-500 dark:text-slate-400 leading-relaxed">
                {ach.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
