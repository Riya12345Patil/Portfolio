import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiMail, FiPhone, FiLinkedin, FiMapPin, FiPrinter } from 'react-icons/fi';
import SectionTitle from '../components/SectionTitle';

export default function Resume() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume" className="py-20 bg-slate-50 dark:bg-slate-900/40 relative overflow-hidden print:p-0 print:bg-white print:dark:bg-white">
      {/* Hide decorative elements during print */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl print:hidden" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 print:px-0 print:max-w-full">
        <div className="print:hidden">
          <SectionTitle
            badge="Resume"
            title="Curriculum Vitae"
            subtitle="View or print my professional resume sheet. Print layout has been optimized for clean 1-page saving."
          />
        </div>

        {/* Action Button Banner */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-8 print:hidden">
          <a
            href="/Riya_Patil_Resume.pdf"
            download="Riya_Patil_Resume.pdf"
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <FiDownload className="w-4.5 h-4.5" />
            <span>Download Resume PDF</span>
          </a>

          <button
            onClick={handlePrint}
            className="flex items-center space-x-2 px-6 py-3 bg-white dark:bg-slate-900 text-slate-800 dark:text-white font-semibold rounded-xl shadow-md border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <FiPrinter className="w-4.5 h-4.5" />
            <span>Print or Save PDF</span>
          </button>
        </div>

        {/* Interactive CV Sheet container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="glass-panel p-8 sm:p-12 rounded-3xl border border-slate-200/60 dark:border-slate-800/40 bg-white dark:bg-slate-950 shadow-2xl relative print:border-none print:shadow-none print:bg-white print:text-black print:p-0 print:m-0"
        >
          {/* Header Contact Block */}
          <div className="border-b-2 border-slate-100 dark:border-slate-800/80 pb-6 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 print:border-slate-300 print:text-black">
            <div>
              <h3 className="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white print:text-black print:text-2xl">
                RIYA PATIL
              </h3>
              <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 print:text-indigo-600 mt-1">
                Software Developer | IT Student
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2 text-xs text-slate-500 dark:text-slate-400 print:text-slate-700">
              <a href="tel:7720038779" className="flex items-center space-x-2 hover:text-indigo-600 transition-colors">
                <FiPhone className="w-3.5 h-3.5 text-indigo-500" />
                <span>+91 7720038779</span>
              </a>
              <a href="mailto:riyadp602@gmail.com" className="flex items-center space-x-2 hover:text-indigo-600 transition-colors">
                <FiMail className="w-3.5 h-3.5 text-indigo-500" />
                <span>riyadp602@gmail.com</span>
              </a>
              <a
                href="https://www.linkedin.com/in/riya-patil0906"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 hover:text-indigo-600 transition-colors"
              >
                <FiLinkedin className="w-3.5 h-3.5 text-indigo-500" />
                <span>linkedin.com/in/riya-patil0906</span>
              </a>
              <div className="flex items-center space-x-2">
                <FiMapPin className="w-3.5 h-3.5 text-indigo-500" />
                <span>Mumbai, Maharashtra, India</span>
              </div>
            </div>
          </div>

          {/* CV Grid Layout */}
          <div className="space-y-6 print:text-black print:space-y-4">
            
            {/* Summary */}
            <div className="space-y-2">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 print:text-slate-500 print:text-xs">
                Professional Summary
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 print:text-slate-800 leading-relaxed font-light">
                Enthusiastic and detail-oriented software developer with a strong foundation in Java, SQL, HTML, CSS, JavaScript, and web development technologies. Completed Diploma in Computer Technology with 88% and currently pursuing B.Tech in Information Technology. Passionate about developing innovative and user-friendly applications while continuously learning new technologies.
              </p>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 print:text-slate-500 print:text-xs">
                Education
              </h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between items-start text-sm">
                    <strong className="text-slate-800 dark:text-white print:text-black font-semibold">
                      B.Tech in Information Technology
                    </strong>
                    <span className="text-xs text-slate-500 print:text-slate-600">2025 – 2028</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-slate-500 print:text-slate-600">
                    <span>Pillai HOC College of Engineering and Technology</span>
                    <span>Pursuing</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-start text-sm">
                    <strong className="text-slate-800 dark:text-white print:text-black font-semibold">
                      Diploma in Computer Technology
                    </strong>
                    <span className="text-xs text-slate-500 print:text-slate-600">2021 – 2024</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-slate-500 print:text-slate-600">
                    <span>Government Polytechnic Pen</span>
                    <span>Aggregate: 88.00%</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-start text-sm">
                    <strong className="text-slate-800 dark:text-white print:text-black font-semibold">
                      Secondary School Certificate (SSC)
                    </strong>
                    <span className="text-xs text-slate-500 print:text-slate-600">2020 – 2021</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-slate-500 print:text-slate-600">
                    <span>A.T. Patil Vidyalaya Washi</span>
                    <span>Percentage: 93.40%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Practical Experience / Internship */}
            <div className="space-y-2">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 print:text-slate-500 print:text-xs">
                Internships
              </h4>
              <div>
                <div className="flex justify-between items-start text-sm">
                  <strong className="text-slate-800 dark:text-white print:text-black font-semibold">
                    Web Development Intern
                  </strong>
                  <span className="text-xs text-slate-500 print:text-slate-600">Jun 2023 – Jul 2023</span>
                </div>
                <div className="text-xs text-slate-500 print:text-slate-600 mb-2">
                  Parigh Technology, Pen
                </div>
                <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-300 print:text-slate-800 space-y-1 pl-1">
                  <li>Worked on responsive web interface creation using HTML5 and CSS3.</li>
                  <li>Built semantic static and dynamic application mockup views.</li>
                </ul>
              </div>
            </div>

            {/* Academic Projects */}
            <div className="space-y-3">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 print:text-slate-500 print:text-xs">
                Projects
              </h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between items-start text-sm">
                    <strong className="text-slate-800 dark:text-white print:text-black font-semibold">
                      Garbage Management System (Web-based)
                    </strong>
                    <span className="text-xs text-slate-500 print:text-slate-600">Jan 2024 – Apr 2024</span>
                  </div>
                  <div className="text-xs text-slate-400 print:text-slate-600 mb-1">
                    Technologies: PHP, MySQL, HTML, CSS, JavaScript
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 print:text-slate-800 leading-normal pl-1">
                    Enables collection logistics and communication between citizens and drivers. Implemented scheduling calendars and user accounts.
                  </p>
                </div>

                <div>
                  <div className="flex justify-between items-start text-sm">
                    <strong className="text-slate-800 dark:text-white print:text-black font-semibold">
                      Food Plazza (Food Ordering System)
                    </strong>
                    <span className="text-xs text-slate-500 print:text-slate-600">Mar 2025 – Apr 2025</span>
                  </div>
                  <div className="text-xs text-slate-400 print:text-slate-600 mb-1">
                    Technologies: Core Java, JDBC, Collections, MySQL
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 print:text-slate-800 leading-normal pl-1">
                    Features CRUD processes, customer ordering workflows, session states, and relational database integrations.
                  </p>
                </div>
              </div>
            </div>

            {/* Core Skills Summary */}
            <div className="space-y-2">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 print:text-slate-500 print:text-xs">
                Technical Skills
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300 print:text-slate-800">
                <div>
                  <strong>Programming & Frontend:</strong> Java, SQL, JavaScript, HTML5, CSS3, Bootstrap, jQuery
                </div>
                <div>
                  <strong>Databases & Tools:</strong> MySQL, Oracle SQL, VS Code, Eclipse, Git, GitHub
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>

      {/* Styled Print Override */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #resume, #resume * {
            visibility: visible;
          }
          #resume {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            padding: 0;
            background: white !important;
            color: black !important;
          }
          .glass-panel {
            border: none !important;
            box-shadow: none !important;
            background: white !important;
            color: black !important;
            padding: 0 !important;
            margin: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
