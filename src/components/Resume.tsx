import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Download, FileText } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { RESUME_PATH } from '../data/portfolio';

export default function Resume() {
  const { isDark } = useTheme();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [pdfAvailable, setPdfAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    fetch(RESUME_PATH, { method: 'HEAD' })
      .then((response) => setPdfAvailable(response.ok))
      .catch(() => setPdfAvailable(false));
  }, []);

  return (
    <section id="resume" ref={ref} className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
            <span className={isDark ? 'text-white' : 'text-dark-900'}>My </span>
            <span className="gradient-text">Resume</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className={`rounded-2xl ${isDark ? 'bg-dark-800/50 border border-dark-700/50' : 'bg-white border border-dark-200 shadow-sm'}`}
        >
          <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 px-5 py-5 sm:px-6 sm:py-6 border-b ${isDark ? 'border-dark-700/50' : 'border-dark-200'}`}>
            <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
              <div className="section-icon-box !w-10 !h-10 !p-2">
                <FileText size={18} className="text-white shrink-0" />
              </div>
              <div className="text-center sm:text-left min-w-0">
                <h3 className={`font-bold ${isDark ? 'text-white' : 'text-dark-900'}`}>Mohammed Salman — Resume</h3>
                <p className={`text-sm ${isDark ? 'text-dark-400' : 'text-dark-500'}`}>Automation Quality Analyst</p>
              </div>
            </div>
            {pdfAvailable && (
              <a href={RESUME_PATH} download className="btn-primary w-full sm:w-auto shrink-0">
                <Download size={16} />
                <span>Download PDF</span>
              </a>
            )}
          </div>

          <div className="relative w-full overflow-hidden rounded-b-2xl" style={{ height: '70vh', minHeight: '500px' }}>
            {pdfAvailable === null && (
              <div className={`flex h-full items-center justify-center ${isDark ? 'bg-dark-800' : 'bg-white'}`}>
                <div className="loading-spinner" />
              </div>
            )}

            {pdfAvailable === false && (
              <div className={`flex h-full flex-col items-center justify-center gap-4 px-6 py-8 text-center ${isDark ? 'bg-dark-800' : 'bg-white'}`}>
                <FileText size={48} className="text-primary-500 shrink-0" />
                <p className={`max-w-md ${isDark ? 'text-dark-300' : 'text-dark-600'}`}>
                  Resume preview is unavailable. Add your PDF to <code className="font-mono text-sm">public/resume/MohammedSalman_Resume.pdf</code> to enable viewing and download.
                </p>
              </div>
            )}

            {pdfAvailable && (
              <>
                <iframe
                  src={RESUME_PATH}
                  title="Mohammed Salman Resume"
                  className="w-full h-full border-0"
                  style={{ background: isDark ? '#1e293b' : '#f8fafc' }}
                />
                <div className={`absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 py-8 sm:hidden ${isDark ? 'bg-dark-800/95' : 'bg-white/95'}`}>
                  <FileText size={48} className="text-primary-500 shrink-0" />
                  <p className={`text-center max-w-sm ${isDark ? 'text-dark-300' : 'text-dark-600'}`}>
                    For the best viewing experience, download the PDF on mobile.
                  </p>
                  <a href={RESUME_PATH} download className="btn-primary w-full max-w-xs">
                    <Download size={16} />
                    <span>Download PDF</span>
                  </a>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
