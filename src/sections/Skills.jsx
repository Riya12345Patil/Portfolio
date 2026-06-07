import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaHtml5, FaCss3Alt, FaJs, FaBootstrap, FaJava, FaGitAlt, FaGithub, FaDatabase 
} from 'react-icons/fa';
import { FiCode, FiCpu, FiDatabase, FiSettings } from 'react-icons/fi';
import SectionTitle from '../components/SectionTitle';

// Fallback/Custom SVGs for icons not available or for highly custom look
const JQueryIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm0 17.5c-3.038 0-5.5-2.462-5.5-5.5s2.462-5.5 5.5-5.5 5.5 2.462 5.5 5.5-2.462 5.5-5.5 5.5zm-2.5-5.5c0-.69.56-1.25 1.25-1.25s1.25.56 1.25 1.25-.56 1.25-1.25 1.25-1.25-.56-1.25-1.25z"/>
  </svg>
);

const EclipseIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15.5c-3.03 0-5.5-2.47-5.5-5.5s2.47-5.5 5.5-5.5 5.5 2.47 5.5 5.5-2.47 5.5-5.5 5.5z" />
  </svg>
);

const VscodeIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.985 6.81a.75.75 0 0 0-.525-.225h-.03L15.3 1.83a.75.75 0 0 0-1.05.51L12.3 9.42l-4.59-3.93a.75.75 0 0 0-1.02.06L.225 11.43a.75.75 0 0 0 0 1.05l6.465 5.88a.75.75 0 0 0 1.02-.06l4.59-3.93 1.95 7.08a.75.75 0 0 0 1.05.51l8.13-4.755a.75.75 0 0 0 .525-.225V6.81z"/>
  </svg>
);

const OracleIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 16c-3.314 0-6-2.686-6-6s2.686-6 6-6 6 2.686 6 6-2.686 6-6 6z"/>
  </svg>
);

export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <FiCode className="w-5 h-5" />,
      skills: [
        { name: 'HTML5', icon: <FaHtml5 className="w-8 h-8 text-orange-500" />, level: 95 },
        { name: 'CSS3', icon: <FaCss3Alt className="w-8 h-8 text-blue-500" />, level: 90 },
        { name: 'JavaScript', icon: <FaJs className="w-8 h-8 text-yellow-500" />, level: 85 },
        { name: 'Bootstrap', icon: <FaBootstrap className="w-8 h-8 text-purple-600" />, level: 88 },
        { name: 'jQuery', icon: <div className="text-blue-400"><JQueryIcon /></div>, level: 75 },
      ]
    },
    {
      title: 'Programming Languages',
      icon: <FiCpu className="w-5 h-5" />,
      skills: [
        { name: 'Java', icon: <FaJava className="w-8 h-8 text-red-500" />, level: 88 },
        { name: 'JavaScript', icon: <FaJs className="w-8 h-8 text-yellow-500" />, level: 85 },
        { name: 'SQL', icon: <FaDatabase className="w-8 h-8 text-sky-500" />, level: 82 },
      ]
    },
    {
      title: 'Databases',
      icon: <FiDatabase className="w-5 h-5" />,
      skills: [
        { name: 'MySQL', icon: <FaDatabase className="w-8 h-8 text-blue-600" />, level: 85 },
        { name: 'Oracle SQL', icon: <div className="text-red-600"><OracleIcon /></div>, level: 78 },
      ]
    },
    {
      title: 'Tools & Version Control',
      icon: <FiSettings className="w-5 h-5" />,
      skills: [
        { name: 'VS Code', icon: <div className="text-blue-500"><VscodeIcon /></div>, level: 90 },
        { name: 'Eclipse', icon: <div className="text-indigo-500"><EclipseIcon /></div>, level: 80 },
        { name: 'Git', icon: <FaGitAlt className="w-8 h-8 text-orange-600" />, level: 85 },
        { name: 'GitHub', icon: <FaGithub className="w-8 h-8 text-slate-800 dark:text-white" />, level: 88 },
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4
      }
    }
  };

  return (
    <section id="skills" className="py-20 bg-slate-50 dark:bg-slate-900/40 relative overflow-hidden">
      {/* Dynamic background element */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionTitle
          badge="Skills"
          title="Technical Competencies"
          subtitle="My coding toolbox including core frontend technologies, databases, and professional development software."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={containerVariants}
              className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 bg-white/70 dark:bg-slate-900/20"
            >
              {/* Category Header */}
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {category.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skillIdx}
                    variants={cardVariants}
                    className="glass-card p-4 rounded-xl flex items-center space-x-4 border border-slate-200/30 dark:border-slate-800/30 bg-white/50 dark:bg-slate-950/20 hover:scale-[1.02]"
                  >
                    <div className="flex-shrink-0">
                      {skill.icon}
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">
                          {skill.name}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {skill.level}%
                        </span>
                      </div>
                      {/* Skill Level Progress Bar */}
                      <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
