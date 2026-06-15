import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Download, Mail, ArrowRight } from 'lucide-react';
import { SiSelenium, SiJenkins, SiTypescript, SiGit } from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { useTypingEffect } from '../hooks/useAnimations';
import { TYPING_TITLES, STATS, PROFILE_IMAGE, PROFILE_IMAGE_FALLBACK, RESUME_PATH } from '../data/portfolio';
import { PlaywrightIcon } from './Icons';
import { isCustomBrandIcon } from './Icons';
import type { SkillIconComponent } from './Icons';
import { getThemeIconColor } from '../constants/theme';

const buttonBaseClass =
  'inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5 min-h-[48px] w-full sm:w-auto sm:min-w-[190px] leading-tight box-border';

const floatingIcons: Array<{
  Icon: SkillIconComponent;
  x: string;
  y: string;
  delay: number;
}> = [
  { Icon: SiSelenium, x: '10%', y: '20%', delay: 0 },
  { Icon: PlaywrightIcon, x: '85%', y: '15%', delay: 0.5 },
  { Icon: SiJenkins, x: '75%', y: '70%', delay: 1 },
  { Icon: FaJava, x: '15%', y: '75%', delay: 1.5 },
  { Icon: SiTypescript, x: '50%', y: '10%', delay: 2 },
  { Icon: SiGit, x: '90%', y: '45%', delay: 2.5 },
];

export default function Hero() {
  const { isDark } = useTheme();
  const typingText = useTypingEffect(TYPING_TITLES);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden animated-gradient"
    >
      {/* Floating tech icons */}
      {floatingIcons.map(({ Icon, x, y, delay }, i) => (
        <motion.div
          key={i}
          className="absolute opacity-10"
          style={{ left: x, top: y }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 6,
            delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {isCustomBrandIcon(Icon) ? (
            <Icon size={32} />
          ) : (
            <Icon size={32} color={getThemeIconColor(isDark)} />
          )}
        </motion.div>
      ))}

      {/* Particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0, 0.6, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            delay: Math.random() * 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, type: 'spring' }}
            className="flex-shrink-0"
          >
            <div className="profile-glass-border float-animation">
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-full overflow-hidden pulse-glow">
                <img
                  src={PROFILE_IMAGE}
                  alt="Mohammed Salman - Automation Quality Analyst"
                  className="w-full h-full object-cover"
                  loading="eager"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = PROFILE_IMAGE_FALLBACK;
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <div className="text-center lg:text-left flex-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <p className={`text-sm sm:text-base font-semibold tracking-widest uppercase mb-3 ${
                isDark ? 'text-primary-400' : 'text-primary-600'
              }`}>
                Welcome to my portfolio
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight mb-4">
                <span className={isDark ? 'text-white' : 'text-dark-900'}>Mohammed</span>{' '}
                <span className="gradient-text">Salman</span>
              </h1>
              <h2 className={`text-xl sm:text-2xl lg:text-3xl font-semibold mb-3 ${
                isDark ? 'text-dark-200' : 'text-dark-700'
              }`}>
                Automation Quality Analyst
              </h2>
              <div className={`text-base sm:text-lg lg:text-xl mb-2 ${
                isDark ? 'text-primary-300' : 'text-primary-600'
              }`}>
                4+ Years Experience
              </div>
            </motion.div>

            {/* Typing Effect */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mb-6"
            >
              <div className={`text-lg sm:text-xl font-mono h-8 ${
                isDark ? 'text-accent-400' : 'text-accent-600'
              }`}>
                <span className="typing-cursor">{typingText}</span>
              </div>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className={`text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed ${
                isDark ? 'text-dark-400' : 'text-dark-500'
              }`}
            >
              Building scalable automation frameworks that accelerate releases and improve software quality.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <a
                href={RESUME_PATH}
                download
                className="btn-primary w-full sm:w-auto"
              >
                <Download size={18} className="shrink-0" />
                <span>Download Resume</span>
              </a>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className={`${buttonBaseClass} cursor-pointer border-2 ${
                  isDark
                    ? 'border-primary-500/50 text-primary-400 hover:bg-primary-500/10'
                    : 'border-primary-500 text-primary-600 hover:bg-primary-50'
                }`}
              >
                <Mail size={18} className="shrink-0" />
                <span>Contact Me</span>
              </button>
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className={`group ${buttonBaseClass} cursor-pointer ${
                  isDark
                    ? 'text-dark-300 hover:text-white'
                    : 'text-dark-600 hover:text-dark-900'
                }`}
              >
                <span>View Projects</span>
                <ArrowRight size={18} className="shrink-0 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, y: -4 }}
              className="stat-card"
            >
              <stat.icon className="w-6 h-6 text-primary-500 mx-auto mb-2" />
              <div className="text-2xl sm:text-3xl font-extrabold gradient-text mb-1">
                {stat.value}
              </div>
              <div className={`text-xs sm:text-sm ${isDark ? 'text-dark-400' : 'text-dark-500'}`}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
