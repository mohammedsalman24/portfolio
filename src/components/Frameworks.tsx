import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useTheme } from '../context/ThemeContext';
import { FRAMEWORK_EXPERTISE } from '../data/portfolio';
import TechIconBox from './TechIconBox';

function SeleniumDiagram({ isDark }: { isDark: boolean }) {
  const boxes = [
    { label: 'BaseTest', x: 200, y: 10 },
    { label: 'DriverFactory', x: 60, y: 80 },
    { label: 'Page Objects', x: 340, y: 80 },
    { label: 'Utilities', x: 60, y: 150 },
    { label: 'Test Classes', x: 340, y: 150 },
    { label: 'Allure Reports', x: 200, y: 220 },
  ];
  const lines = [[0,1],[0,2],[1,3],[2,4],[3,5],[4,5]];
  const c1 = isDark ? '#3b82f6' : '#2563eb';
  const c2 = isDark ? '#8b5cf6' : '#7c3aed';
  const txt = isDark ? '#e2e8f0' : '#1e293b';
  const bg = isDark ? 'rgba(30,41,59,0.5)' : 'rgba(241,245,249,0.8)';

  return (
    <svg viewBox="0 0 460 270" className="w-full max-w-md mx-auto">
      <defs><linearGradient id="sg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor={c1} /><stop offset="100%" stopColor={c2} /></linearGradient></defs>
      {lines.map(([a, b], i) => (
        <line key={i} x1={boxes[a].x + 60} y1={boxes[a].y + 25} x2={boxes[b].x + 60} y2={boxes[b].y + 5} stroke="url(#sg)" strokeWidth="2" opacity="0.5" />
      ))}
      {boxes.map((box, i) => (
        <g key={i}>
          <rect x={box.x} y={box.y} width="120" height="30" rx="8" fill={bg} stroke="url(#sg)" strokeWidth="1.5" />
          <text x={box.x + 60} y={box.y + 19} textAnchor="middle" fill={txt} fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">{box.label}</text>
        </g>
      ))}
    </svg>
  );
}

function PlaywrightDiagram({ isDark }: { isDark: boolean }) {
  const boxes = [
    { label: 'Fixtures', x: 200, y: 10 },
    { label: 'Page Objects', x: 60, y: 80 },
    { label: 'Utilities', x: 340, y: 80 },
    { label: 'Test Data', x: 60, y: 150 },
    { label: 'Tests', x: 340, y: 150 },
    { label: 'Reports', x: 200, y: 220 },
  ];
  const lines = [[0,1],[0,2],[1,3],[2,4],[3,5],[4,5]];
  const c1 = isDark ? '#3b82f6' : '#2563eb';
  const c2 = isDark ? '#8b5cf6' : '#7c3aed';
  const txt = isDark ? '#e2e8f0' : '#1e293b';
  const bg = isDark ? 'rgba(30,41,59,0.5)' : 'rgba(241,245,249,0.8)';

  return (
    <svg viewBox="0 0 460 270" className="w-full max-w-md mx-auto">
      <defs><linearGradient id="pg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor={c1} /><stop offset="100%" stopColor={c2} /></linearGradient></defs>
      {lines.map(([a, b], i) => (
        <line key={i} x1={boxes[a].x + 60} y1={boxes[a].y + 25} x2={boxes[b].x + 60} y2={boxes[b].y + 5} stroke="url(#pg)" strokeWidth="2" opacity="0.5" />
      ))}
      {boxes.map((box, i) => (
        <g key={i}>
          <rect x={box.x} y={box.y} width="120" height="30" rx="8" fill={bg} stroke="url(#pg)" strokeWidth="1.5" />
          <text x={box.x + 60} y={box.y + 19} textAnchor="middle" fill={txt} fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">{box.label}</text>
        </g>
      ))}
    </svg>
  );
}

export default function Frameworks() {
  const { isDark } = useTheme();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="frameworks" ref={ref} className={`section-padding ${isDark ? 'bg-dark-900/50' : 'bg-dark-50'}`}>
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
            <span className={isDark ? 'text-white' : 'text-dark-900'}>Framework </span>
            <span className="gradient-text">Expertise</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
        </motion.div>

        {/* Architecture Diagrams */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 }}
            className={`p-6 rounded-2xl ${isDark ? 'bg-dark-800/50 border border-dark-700/50' : 'bg-white border border-dark-200 shadow-sm'}`}>
            <h3 className={`text-xl font-bold mb-4 text-center ${isDark ? 'text-white' : 'text-dark-900'}`}>Selenium Framework Architecture</h3>
            <SeleniumDiagram isDark={isDark} />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 }}
            className={`p-6 rounded-2xl ${isDark ? 'bg-dark-800/50 border border-dark-700/50' : 'bg-white border border-dark-200 shadow-sm'}`}>
            <h3 className={`text-xl font-bold mb-4 text-center ${isDark ? 'text-white' : 'text-dark-900'}`}>Playwright Framework Architecture</h3>
            <PlaywrightDiagram isDark={isDark} />
          </motion.div>
        </div>

        {/* Expertise Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {FRAMEWORK_EXPERTISE.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 + i * 0.05 }}
              whileHover={{ y: -4 }}
              className={`px-5 pt-6 pb-5 sm:px-6 sm:pt-7 rounded-2xl card-hover flex flex-col items-center text-center ${isDark ? 'bg-dark-800/50 border border-dark-700/50 hover:border-primary-500/30' : 'bg-white border border-dark-200 hover:border-primary-300 shadow-sm'}`}>
              <TechIconBox icon={item.icon} variant="soft" isDark={isDark} />
              <h3 className={`font-bold mb-2 mt-4 text-sm ${isDark ? 'text-white' : 'text-dark-900'}`}>{item.title}</h3>
              <p className={`text-xs ${isDark ? 'text-dark-400' : 'text-dark-500'}`}>{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
