import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, ChevronRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { EXPERIENCES } from '../data/portfolio';

export default function Experience() {
  const { isDark } = useTheme();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" ref={ref} className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
            <span className={isDark ? 'text-white' : 'text-dark-900'}>Work </span>
            <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-accent-500 md:-translate-x-1/2" />

          {EXPERIENCES.map((exp, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 + i * 0.2, duration: 0.6 }}
              className={`relative flex flex-col md:flex-row gap-8 mb-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              {/* Timeline dot */}
              <div className="absolute left-5 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 border-4 border-dark-900 md:-translate-x-1/2 z-10 top-6" style={{ borderColor: isDark ? '#020617' : '#ffffff' }} />

              {/* Spacer */}
              <div className="hidden md:block md:w-1/2" />

              {/* Card */}
              <div className={`ml-12 md:ml-0 md:w-1/2 p-6 rounded-2xl card-hover ${isDark ? 'bg-dark-800/50 border border-dark-700/50' : 'bg-white border border-dark-200 shadow-sm'}`}>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0">
                    <Briefcase size={18} className="text-white" />
                  </div>
                  <div>
                    <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-dark-900'}`}>{exp.company}</h3>
                    <p className={`text-sm font-semibold ${isDark ? 'text-primary-400' : 'text-primary-600'}`}>{exp.role}</p>
                    <p className={`text-sm ${isDark ? 'text-dark-400' : 'text-dark-500'}`}>{exp.duration}</p>
                  </div>
                </div>

                <div className={`px-3 py-1.5 rounded-lg text-xs font-medium inline-block mb-4 ${isDark ? 'bg-primary-500/10 text-primary-400' : 'bg-primary-50 text-primary-700'}`}>
                  {exp.project} — {exp.domain}
                </div>

                <ul className="space-y-2">
                  {exp.achievements.map((a, ai) => (
                    <li key={ai} className={`flex items-start gap-2 text-sm ${isDark ? 'text-dark-300' : 'text-dark-600'}`}>
                      <ChevronRight size={14} className="text-primary-500 mt-0.5 flex-shrink-0" />
                      {a}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-4">
                  {exp.tech.map((t, ti) => (
                    <span key={ti} className={`px-3.5 py-1 rounded-lg text-xs font-medium ${isDark ? 'bg-dark-700/50 text-dark-300' : 'bg-dark-100 text-dark-600'}`}>{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
