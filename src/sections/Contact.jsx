import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle } from 'react-icons/fi';
import SectionTitle from '../components/SectionTitle';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const contactInfo = [
    {
      icon: <FiPhone className="w-5 h-5 text-indigo-500" />,
      label: 'Phone Call',
      value: '+91 7720038779',
      href: 'tel:7720038779'
    },
    {
      icon: <FiMail className="w-5 h-5 text-purple-500" />,
      label: 'Email Inbox',
      value: 'riyadp602@gmail.com',
      href: 'mailto:riyadp602@gmail.com'
    },
    {
      icon: <FiMapPin className="w-5 h-5 text-pink-500" />,
      label: 'Location',
      value: 'Mumbai, Maharashtra, India',
      href: 'https://maps.google.com/?q=Mumbai,Maharashtra,India'
    }
  ];

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = 'Email is invalid';
    }
    
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Auto close success popup after 5s
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error message when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Decorative blob */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionTitle
          badge="Get in Touch"
          title="Contact Me"
          subtitle="Feel free to reach out for internship opportunities, project collaborations, or queries."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left: Contact Info Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
              Let's Connect
            </h3>
            <p className="text-slate-500 dark:text-slate-400 font-light leading-relaxed mb-6">
              I am open to discuss web developments, student mentorships, or internships. You can contact me directly using these options or drop me a message via the form.
            </p>

            <div className="space-y-4">
              {contactInfo.map((info, idx) => (
                <a
                  key={idx}
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : undefined}
                  rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="glass-card p-5 rounded-2xl flex items-center space-x-4 border border-slate-200/50 dark:border-slate-800/40 bg-slate-50/50 dark:bg-slate-900/10 hover:scale-[1.02] block"
                >
                  <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 rounded-xl shadow-sm">
                    {info.icon}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      {info.label}
                    </div>
                    <div className="text-sm font-bold text-slate-700 dark:text-slate-200">
                      {info.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Message Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/20 relative overflow-hidden">
              
              <AnimatePresence>
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm z-20 flex flex-col items-center justify-center text-center p-6"
                  >
                    <FiCheckCircle className="w-16 h-16 text-emerald-500 mb-4 animate-bounce-slow" />
                    <h4 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
                      Message Sent Successfully!
                    </h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-light max-w-sm">
                      Thank you for contacting me. I will get back to you as soon as possible.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border ${
                        errors.name ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500'
                      } text-slate-800 dark:text-white placeholder-slate-400 outline-none transition-all focus:ring-2 focus:ring-indigo-500/10 text-sm`}
                    />
                    {errors.name && <span className="text-xs text-red-500">{errors.name}</span>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Your Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border ${
                        errors.email ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500'
                      } text-slate-800 dark:text-white placeholder-slate-400 outline-none transition-all focus:ring-2 focus:ring-indigo-500/10 text-sm`}
                    />
                    {errors.email && <span className="text-xs text-red-500">{errors.email}</span>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Internship Inquiry"
                    className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border ${
                      errors.subject ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500'
                    } text-slate-800 dark:text-white placeholder-slate-400 outline-none transition-all focus:ring-2 focus:ring-indigo-500/10 text-sm`}
                  />
                  {errors.subject && <span className="text-xs text-red-500">{errors.subject}</span>}
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Write your message here..."
                    className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border ${
                      errors.message ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500'
                    } text-slate-800 dark:text-white placeholder-slate-400 outline-none transition-all focus:ring-2 focus:ring-indigo-500/10 text-sm resize-none`}
                  />
                  {errors.message && <span className="text-xs text-red-500">{errors.message}</span>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center space-x-2 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/25 active:scale-98 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <FiSend className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
