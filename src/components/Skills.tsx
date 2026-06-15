import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useTheme } from '../context/ThemeContext';
import { SKILL_CATEGORIES } from '../data/portfolio';
import SkillIcon from './SkillIcon';
import TechIconBox from './TechIconBox';

export default function Skills() {
  const { isDark } = useTheme();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" ref={ref} className={`section-padding ${isDark ? 'bg-dark-900/50' : 'bg-dark-50'}`}>
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
            <span className={isDark ? 'text-white' : 'text-dark-900'}>Technical </span>
            <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat, ci) => (
            <motion.div
              key={ci}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: ci * 0.08, duration: 0.5 }}
              className={`rounded-2xl card-hover overflow-hidden ${
                isDark ? 'bg-dark-800/50 border border-dark-700/50' : 'bg-white border border-dark-200 shadow-sm'
              }`}
            >
              <div className="px-5 pt-6 pb-4 sm:px-6 sm:pt-7">
                <div className="flex flex-col items-center text-center gap-4 mb-5">
                  <TechIconBox icon={cat.icon} isDark={isDark} />
                  <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-dark-900'}`}>{cat.title}</h3>
                </div>
                <div className="flex flex-wrap justify-center gap-2.5 w-full">
                  {cat.skills.map((skill, si) => (
                    <div
                      key={si}
                      className={`skill-pill cursor-default ${
                        isDark
                          ? 'bg-dark-700/50 text-dark-200 hover:bg-dark-600/80 border border-dark-600/30'
                          : 'bg-dark-100 text-dark-700 hover:bg-dark-200 border border-dark-200'
                      }`}
                    >
                      <SkillIcon icon={skill.icon} isDark={isDark} />
                      <span className="truncate">{skill.name}</span>
                    </div>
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
