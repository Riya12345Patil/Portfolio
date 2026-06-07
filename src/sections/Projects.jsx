import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiExternalLink, FiFolder, FiGitBranch, FiTerminal } from 'react-icons/fi';
import SectionTitle from '../components/SectionTitle';

export default function Projects() {
  const projectList = [
    {
      title: 'Garbage Management System',
      duration: 'Jan 2024 – Apr 2024',
      technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      description: 'A web-based waste coordination platform designed to bridge the communication gap between citizens and collection drivers, allowing structured municipal waste management.',
      features: [
        'Secure user registration & separate driver login panels',
        'Intuitive calendar schedule management for garbage pickups',
        'Interactive driver tracking and zone management',
        'Responsive layout built for desktop and mobile browsers',
        'Robust SQL inputs validation for security compliance'
      ],
      icon: <FiFolder className="w-6 h-6 text-indigo-500" />,
      gradient: 'from-blue-600/20 to-emerald-600/20'
    },
    {
      title: 'Food Plazza',
      duration: 'Mar 2025 – Apr 2025',
      technologies: ['Core Java', 'JDBC', 'Collections Framework', 'Advanced Java', 'MySQL'],
      description: 'An enterprise-style console/desktop food ordering system backed by a relational database, focusing on transactional integrity and clean code structures.',
      features: [
        'Complete CRUD Operations for menu management',
        'Secure customer login and session tracking mechanisms',
        'JDBC database integrations with transaction rollbacks',
        'Order placement, receipt compilation, and tracking structures',
        'Custom Collections implementations for optimized search indexing'
      ],
      icon: <FiTerminal className="w-6 h-6 text-purple-500" />,
      gradient: 'from-purple-600/20 to-pink-600/20'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-900/40 relative overflow-hidden">
      {/* Decorative background blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionTitle
          badge="Projects"
          title="Featured Work"
          subtitle="A selection of software platforms I've architected, focusing on clean database integration and usability."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projectList.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel rounded-3xl border border-slate-200/50 dark:border-slate-800/40 overflow-hidden flex flex-col h-full bg-white dark:bg-slate-900/10 hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Card Banner / Header representing project */}
              <div className={`h-32 bg-gradient-to-br ${project.gradient} flex items-center justify-between px-8 relative overflow-hidden`}>
                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 dark:bg-black/5 rounded-full blur-2xl group-hover:scale-150 transition-all duration-700" />
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-white/80 dark:bg-slate-900/80 rounded-2xl shadow-md">
                    {project.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-800 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      {project.duration}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-8 flex-grow flex flex-col justify-between space-y-6">
                <div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-light mb-6">
                    {project.description}
                  </p>

                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Core Features
                    </h4>
                    <ul className="space-y-2.5">
                      {project.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start text-sm text-slate-600 dark:text-slate-300 font-light">
                          <span className="mr-2 text-indigo-500 mt-1 flex-shrink-0">✔</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-800/60">
                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200/20 dark:border-slate-800/40"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions buttons */}
                  <div className="flex space-x-4 pt-2">
                    <a
                      href="https://github.com/Riya12345Patil/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    >
                      <FiCode className="w-4 h-4" />
                      <span>Code Repository</span>
                    </a>
                    
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        alert('Demo deployment link: Coming soon!');
                      }}
                      className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    >
                      <FiExternalLink className="w-4 h-4" />
                      <span>Live Preview</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
