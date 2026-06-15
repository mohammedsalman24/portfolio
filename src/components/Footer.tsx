import { motion } from 'framer-motion';
import { Heart, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { useTheme } from '../context/ThemeContext';
import { NAV_ITEMS, SOCIAL_LINKS } from '../data/portfolio';
import { NaukriIcon } from './Icons';
import type { SkillIconComponent } from './Icons';
import { isCustomBrandIcon } from './Icons';
import { getThemeIconColor } from '../constants/theme';

export default function Footer() {
  const { isDark } = useTheme();
  const themeColor = getThemeIconColor(isDark);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const socials: Array<{ icon: SkillIconComponent; href: string; label: string }> = [
    { icon: FaGithub, href: SOCIAL_LINKS.github, label: 'GitHub' },
    { icon: FaLinkedin, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
    { icon: Mail, href: `mailto:${SOCIAL_LINKS.email}`, label: 'Email' },
    { icon: NaukriIcon, href: SOCIAL_LINKS.naukri, label: 'Naukri' },
  ];

  return (
    <footer className={`py-12 px-6 border-t ${isDark ? 'bg-dark-950 border-dark-800' : 'bg-white border-dark-200'}`}>
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          <div>
            <span className="text-2xl font-extrabold gradient-text">MS</span>
            <p className={`mt-3 text-sm leading-relaxed ${isDark ? 'text-dark-400' : 'text-dark-500'}`}>
              Automation Quality Analyst building scalable frameworks that accelerate releases and improve software quality.
            </p>
          </div>

          <div>
            <h4 className={`font-bold mb-4 ${isDark ? 'text-white' : 'text-dark-900'}`}>Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <button key={item.id} onClick={() => scrollTo(item.id)}
                  className={`text-sm text-left transition-colors cursor-pointer ${isDark ? 'text-dark-400 hover:text-primary-400' : 'text-dark-500 hover:text-primary-600'}`}>
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className={`font-bold mb-4 ${isDark ? 'text-white' : 'text-dark-900'}`}>Connect</h4>
            <div className="flex gap-3">
              {socials.map((s, i) => (
                <motion.a key={i} href={s.href} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.1, y: -2 }}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${isDark ? 'bg-dark-800 hover:bg-dark-700' : 'bg-dark-100 hover:bg-dark-200'}`}
                  aria-label={s.label}>
                  {isCustomBrandIcon(s.icon) ? (
                    <s.icon size={18} />
                  ) : (
                    <s.icon size={18} color={themeColor} className="block" />
                  )}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className={`pt-8 border-t text-center ${isDark ? 'border-dark-800' : 'border-dark-200'}`}>
          <p className={`text-sm flex items-center justify-center gap-1 ${isDark ? 'text-dark-500' : 'text-dark-400'}`}>
            Designed and Developed with <Heart size={14} className="text-red-500 fill-red-500" /> by
            <span className={`font-semibold ${isDark ? 'text-white' : 'text-dark-900'}`}> Mohammed Salman</span>
          </p>
          <p className={`text-xs mt-2 ${isDark ? 'text-dark-600' : 'text-dark-400'}`}>
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
