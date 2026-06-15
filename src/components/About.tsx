import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Calendar, Award } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { ABOUT_FEATURES } from '../data/portfolio';
import TechIconBox from './TechIconBox';

export default function About() {
  const { isDark } = useTheme();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="section-padding" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
            <span className={isDark ? 'text-white' : 'text-dark-900'}>About </span>
            <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2, duration: 0.6 }}>
            <div className={`space-y-5 text-base sm:text-lg leading-relaxed ${isDark ? 'text-dark-300' : 'text-dark-600'}`}>
              <p>Automation Test Engineer with around <strong className={isDark ? 'text-white' : 'text-dark-900'}>4 years of experience</strong> building scalable automation frameworks from scratch using <strong className={isDark ? 'text-primary-400' : 'text-primary-600'}>Selenium (Java)</strong> and <strong className={isDark ? 'text-primary-400' : 'text-primary-600'}>Playwright (TypeScript)</strong>.</p>
              <p>Specialized in <strong className={isDark ? 'text-white' : 'text-dark-900'}>UI Automation, API Testing, Performance Testing, CI/CD integration, cross-browser testing, parallel execution,</strong> and test optimization.</p>
              <p>Successfully reduced regression execution time by approximately <span className="gradient-text font-bold">50%</span> and increased automation coverage by approximately <span className="gradient-text font-bold">40%</span>.</p>
              <p>Experienced in <strong className={isDark ? 'text-white' : 'text-dark-900'}>FinTech, ESG, and Pharma</strong> domains.</p>
            </div>
            <div className="flex flex-wrap gap-3 mt-8">
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium leading-none ${isDark ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20' : 'bg-primary-50 text-primary-700 border border-primary-200'}`}>
                <MapPin size={14} className="shrink-0" />
                <span>Chennai, India</span>
              </div>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium leading-none ${isDark ? 'bg-accent-500/10 text-accent-400 border border-accent-500/20' : 'bg-purple-50 text-purple-700 border border-purple-200'}`}>
                <Calendar size={14} className="shrink-0" />
                <span>4+ Years Experience</span>
              </div>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium leading-none ${isDark ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-green-50 text-green-700 border border-green-200'}`}>
                <Award size={14} className="shrink-0" />
                <span>ISTQB Certified</span>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 50 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.4, duration: 0.6 }} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_FEATURES.map((feature, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5 + i * 0.1 }} whileHover={{ y: -4 }}
                className={`px-5 pt-6 pb-5 sm:px-6 sm:pt-7 rounded-2xl card-hover flex flex-col items-center text-center ${isDark ? 'bg-dark-800/50 border border-dark-700/50 hover:border-primary-500/30' : 'bg-white border border-dark-200 hover:border-primary-300 shadow-sm'}`}>
                <TechIconBox icon={feature.icon} isDark={isDark} />
                <h3 className={`font-bold mb-2 mt-4 ${isDark ? 'text-white' : 'text-dark-900'}`}>{feature.title}</h3>
                <p className={`text-sm ${isDark ? 'text-dark-400' : 'text-dark-500'}`}>{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
