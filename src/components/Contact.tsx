import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Copy, Check, Send, ExternalLink } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa6';
import { useTheme } from '../context/ThemeContext';
import { SOCIAL_LINKS } from '../data/portfolio';
import { NaukriIcon } from './Icons';
import { isCustomBrandIcon } from './Icons';

export default function Contact() {
  const { isDark } = useTheme();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(SOCIAL_LINKS.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:${SOCIAL_LINKS.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Hi Mohammed,\n\nMy name is ${formData.name}.\n\n${formData.message}\n\nBest regards,\n${formData.name}\n${formData.email}`)}`;
    window.open(mailtoLink, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const contacts = [
    { icon: Mail, label: 'Email', value: SOCIAL_LINKS.email, href: `mailto:${SOCIAL_LINKS.email}` },
    { icon: FaLinkedin, label: 'LinkedIn', value: 'Mohammed Salman', href: SOCIAL_LINKS.linkedin },
    { icon: FaGithub, label: 'GitHub', value: 'mohammedsalman24', href: SOCIAL_LINKS.github },
    { icon: NaukriIcon, label: 'Naukri', value: 'View Profile', href: SOCIAL_LINKS.naukri },
  ];

  const inputClass = `w-full px-4 py-3 rounded-xl text-sm outline-none transition-all ${
    isDark
      ? 'bg-dark-800/50 border border-dark-700/50 text-white placeholder-dark-500 focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20'
      : 'bg-dark-50 border border-dark-200 text-dark-900 placeholder-dark-400 focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20'
  }`;

  return (
    <section id="contact" ref={ref} className={`section-padding ${isDark ? 'bg-dark-900/50' : 'bg-dark-50'}`}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
            <span className={isDark ? 'text-white' : 'text-dark-900'}>Get In </span>
            <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full mb-4" />
          <p className={`max-w-xl mx-auto ${isDark ? 'text-dark-400' : 'text-dark-500'}`}>
            I'm always open to new opportunities and collaborations. Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Cards */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 }} className="space-y-4">
            {contacts.map((c, i) => (
              <motion.a key={i} href={c.href} target="_blank" rel="noopener noreferrer"
                whileHover={{ x: 6 }}
                className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${isDark ? 'bg-dark-800/50 border border-dark-700/50 hover:border-primary-500/30' : 'bg-white border border-dark-200 hover:border-primary-300 shadow-sm'}`}>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0 p-2.5">
                  {isCustomBrandIcon(c.icon) ? (
                    <c.icon size={22} />
                  ) : (
                    <c.icon size={20} color="#ffffff" className="block shrink-0 text-white" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${isDark ? 'text-dark-400' : 'text-dark-500'}`}>{c.label}</p>
                  <p className={`font-semibold truncate ${isDark ? 'text-white' : 'text-dark-900'}`}>{c.value}</p>
                </div>
                <ExternalLink size={16} className={`shrink-0 ${isDark ? 'text-dark-500' : 'text-dark-400'}`} />
              </motion.a>
            ))}

            {/* Copy Email Button */}
              <motion.button onClick={copyEmail} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className={`w-full inline-flex items-center justify-center gap-2 p-4 rounded-2xl font-semibold leading-none transition-all cursor-pointer ${
                isDark ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20 hover:bg-primary-500/20' : 'bg-primary-50 text-primary-700 border border-primary-200 hover:bg-primary-100'
              }`}>
              {copied ? <><Check size={18} className="shrink-0" /> <span>Email Copied!</span></> : <><Copy size={18} className="shrink-0" /> <span>Copy Email Address</span></>}
            </motion.button>
          </motion.div>

          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 }}>
            <form onSubmit={handleSubmit}
              className={`p-6 rounded-2xl space-y-4 ${isDark ? 'bg-dark-800/50 border border-dark-700/50' : 'bg-white border border-dark-200 shadow-sm'}`}>
              <div className="grid sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Your Name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputClass} />
                <input type="email" placeholder="Your Email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputClass} />
              </div>
              <input type="text" placeholder="Subject" required value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} className={inputClass} />
              <textarea placeholder="Your Message" required rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className={`${inputClass} resize-none`} />
              <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="btn-primary w-full">
                {submitted ? <><Check size={18} className="shrink-0" /> <span>Message Sent!</span></> : <><Send size={18} className="shrink-0" /> <span>Send Message</span></>}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
