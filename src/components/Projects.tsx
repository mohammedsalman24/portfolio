import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Github } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { PROJECTS } from '../data/portfolio';
import TechIconBox from './TechIconBox';

export default function Projects() {
  const { isDark } = useTheme();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="projects" ref={ref} className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
            <span className={isDark ? 'text-white' : 'text-dark-900'}>Featured </span>
            <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 + i * 0.15 }}
              whileHover={{ y: -8 }}
              className={`group relative p-6 rounded-2xl overflow-hidden card-hover ${isDark ? 'bg-dark-800/50 border border-dark-700/50' : 'bg-white border border-dark-200 shadow-sm'}`}>
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-accent-500 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="flex items-center justify-between mb-4">
                <TechIconBox icon={project.icon} isDark={isDark} />
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className={`p-2 rounded-lg transition-colors shrink-0 ${isDark ? 'text-dark-400 hover:text-white hover:bg-white/10' : 'text-dark-500 hover:text-dark-900 hover:bg-dark-100'}`}
                    aria-label={`View ${project.title} on GitHub`}>
                    <Github size={20} />
                  </a>
                )}
              </div>

              <h3 className={`text-lg font-bold mb-3 ${isDark ? 'text-white' : 'text-dark-900'}`}>{project.title}</h3>
              <p className={`text-sm mb-4 leading-relaxed ${isDark ? 'text-dark-400' : 'text-dark-500'}`}>{project.description}</p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, ti) => (
                  <span key={ti} className={`px-3 py-1 rounded-lg text-xs font-medium ${isDark ? 'bg-primary-500/10 text-primary-400' : 'bg-primary-50 text-primary-700'}`}>{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
