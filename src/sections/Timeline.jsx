import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiBookOpen, FiCalendar, FiMapPin } from 'react-icons/fi';
import SectionTitle from '../components/SectionTitle';

export default function Timeline() {
  const education = [
    {
      degree: 'B.Tech in Information Technology',
      institution: 'Pillai HOC College of Engineering and Technology',
      duration: '2025 – 2028',
      score: 'Pursuing',
      description: 'Currently studying advanced web systems, database architectures, information systems, and computer networks.'
    },
    {
      degree: 'Diploma in Computer Technology',
      institution: 'Government Polytechnic Pen',
      duration: '2021 – 2024',
      score: 'Aggregate: 88.00%',
      description: 'Acquired a solid grounding in software engineering principles, Java programming, SQL, object-oriented concepts, and project lifecycles.'
    },
    {
      degree: 'SSC (Secondary School Certificate)',
      institution: 'A.T. Patil Vidyalaya Washi',
      duration: '2020 – 2021',
      score: 'Percentage: 93.40%',
      description: 'Completed secondary education with honors, establishing core analytic, mathematical, and science competencies.'
    }
  ];

  const internship = [
    {
      role: 'Web Development Intern',
      company: 'Parigh Technology, Pen',
      duration: 'Jun 2023 – Jul 2023',
      location: 'Pen, Maharashtra, India',
      responsibilities: [
        'Collaborated on real-world frontend web dev operations.',
        'Authored and styled highly modular responsive web layouts.',
        'Extensively implemented semantic HTML5 and vanilla CSS3 configurations.',
        'Designed interactive, user-focused dashboard interfaces.',
        'Assisted in building functional prototypes and dynamic components.'
      ]
    }
  ];

  return (
    <section id="timeline" className="py-20 bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 left-0 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionTitle
          badge="Timeline"
          title="Education & Experience"
          subtitle="A summary of my academic achievements and professional developer training."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Education */}
          <div className="lg:col-span-6 space-y-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <FiBookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white">
                Education
              </h3>
            </div>

            <div className="relative border-l-2 border-slate-100 dark:border-slate-800/80 ml-4 pl-8 space-y-10">
              {education.map((edu, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline Bullet */}
                  <span className="absolute -left-[41px] top-1.5 flex items-center justify-center w-6 h-6 rounded-full bg-white dark:bg-slate-950 border-2 border-indigo-500 text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  </span>

                  {/* Card Content */}
                  <div className="glass-card p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/40 bg-slate-50/50 dark:bg-slate-900/10">
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                      <h4 className="text-lg font-bold text-slate-800 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {edu.degree}
                      </h4>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/10">
                        {edu.score}
                      </span>
                    </div>

                    <div className="flex items-center space-x-4 text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
                      <span className="flex items-center space-x-1">
                        <FiBookOpen className="w-3.5 h-3.5" />
                        <span>{edu.institution}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <FiCalendar className="w-3.5 h-3.5" />
                        <span>{edu.duration}</span>
                      </span>
                    </div>

                    <p className="text-sm font-light text-slate-600 dark:text-slate-300 leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Internship */}
          <div className="lg:col-span-6 space-y-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
                <FiBriefcase className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white">
                Internship
              </h3>
            </div>

            <div className="relative border-l-2 border-slate-100 dark:border-slate-800/80 ml-4 pl-8 space-y-10">
              {internship.map((intern, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline Bullet */}
                  <span className="absolute -left-[41px] top-1.5 flex items-center justify-center w-6 h-6 rounded-full bg-white dark:bg-slate-950 border-2 border-purple-500 text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-all duration-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  </span>

                  {/* Card Content */}
                  <div className="glass-card p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/40 bg-slate-50/50 dark:bg-slate-900/10">
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                      <h4 className="text-lg font-bold text-slate-800 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                        {intern.role}
                      </h4>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs font-medium text-slate-500 dark:text-slate-400 mb-4">
                      <span className="flex items-center space-x-1">
                        <FiBriefcase className="w-3.5 h-3.5" />
                        <span>{intern.company}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <FiCalendar className="w-3.5 h-3.5" />
                        <span>{intern.duration}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <FiMapPin className="w-3.5 h-3.5" />
                        <span>{intern.location}</span>
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Key Responsibilities:
                      </h5>
                      <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 font-light">
                        {intern.responsibilities.map((resp, rIdx) => (
                          <li key={rIdx} className="flex items-start space-x-2">
                            <span className="text-purple-500 mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-purple-500" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
