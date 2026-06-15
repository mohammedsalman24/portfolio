import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Hash } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { CERTIFICATIONS } from '../data/portfolio';
import TechIconBox from './TechIconBox';

export default function Certifications() {
  const { isDark } = useTheme();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="certifications" ref={ref} className={`section-padding ${isDark ? 'bg-dark-900/50' : 'bg-dark-50'}`}>
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
            <span className={isDark ? 'text-white' : 'text-dark-900'}>Professional </span>
            <span className="gradient-text">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {CERTIFICATIONS.map((cert, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 + i * 0.15 }}
              whileHover={{ y: -4 }}
              className={`relative px-5 pt-6 pb-5 sm:px-6 sm:pt-7 rounded-2xl card-hover ${isDark ? 'bg-dark-800/50 border border-dark-700/50' : 'bg-white border border-dark-200 shadow-sm'}`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary-500/10 to-transparent rounded-bl-full pointer-events-none" />

              <div className="relative flex flex-col items-center text-center">
                <TechIconBox icon={cert.icon} isDark={isDark} />
                <h3 className={`text-xl font-bold mb-2 mt-4 ${isDark ? 'text-white' : 'text-dark-900'}`}>{cert.title}</h3>
                {cert.institution && (
                  <p className={`text-sm mb-2 ${isDark ? 'text-dark-400' : 'text-dark-500'}`}>{cert.institution}</p>
                )}
                <div className={`inline-flex items-center justify-center gap-2 text-sm font-mono ${isDark ? 'text-primary-400' : 'text-primary-600'}`}>
                  <Hash size={14} className="shrink-0" />
                  <span>{cert.certNumber}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
