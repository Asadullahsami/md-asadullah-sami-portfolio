import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Linkedin, Facebook, Github, Mail, Send, CheckCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSuccess(false), 3000);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const socialLinks = [
    { icon: <Linkedin size={24} />, href: "https://www.linkedin.com/in/md-asadullah-sami-2750b72a1/", label: "LinkedIn" },
    { icon: <Facebook size={24} />, href: "https://www.facebook.com/share/1KHJqsJQEC/?mibextid=wwXIfr", label: "Facebook" },
    { icon: <Github size={24} />, href: "https://github.com/Asadullahsami", label: "GitHub" }
  ];

  return (
    <footer id="connect" className="py-24 relative z-10 border-t border-white/10 bg-[#0a0f0f]/50 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center justify-center text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="font-display text-4xl font-bold tracking-tight text-white mb-2">
            Connect <span className="text-[#00ffff] font-mono text-xl font-normal">//</span>
          </h2>
          <p className="font-mono text-gray-400 text-sm uppercase tracking-widest">Let's Build The Future</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 w-full mb-16">
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel p-8 rounded-2xl text-left"
          >
            <h3 className="font-display text-2xl font-bold text-white mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-mono text-gray-400 mb-2">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#00ffff]/50 focus:ring-1 focus:ring-[#00ffff]/50 transition-all font-sans"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-mono text-gray-400 mb-2">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#00ffff]/50 focus:ring-1 focus:ring-[#00ffff]/50 transition-all font-sans"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-mono text-gray-400 mb-2">Message</label>
                <textarea 
                  id="message" 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#00ffff]/50 focus:ring-1 focus:ring-[#00ffff]/50 transition-all font-sans resize-none"
                  placeholder="Hello..."
                ></textarea>
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting || isSuccess}
                className="w-full py-4 rounded-lg bg-[#00ffff]/10 border border-[#00ffff]/30 text-[#00ffff] font-mono font-bold hover:bg-[#00ffff]/20 hover:neon-glow-cyan transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="animate-pulse">Sending...</span>
                ) : isSuccess ? (
                  <>
                    <CheckCircle size={18} />
                    <span>Message Sent!</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Social Links & Info */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center lg:items-start justify-center"
          >
            <div className="flex gap-6 mb-12">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-4 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-[#00ffff] hover:border-[#00ffff]/50 hover:bg-[#00ffff]/10 transition-all duration-300 neon-glow-cyan"
                  aria-label={link.label}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>

            <a 
              href="mailto:mdasadullahsami2@gmail.com" 
              className="group flex items-center gap-2 text-lg font-mono text-gray-300 hover:text-[#b74cf5] transition-colors mb-8"
            >
              <Mail size={18} className="group-hover:neon-text-purple" />
              <span className="border-b border-transparent group-hover:border-[#b74cf5]/50 pb-1">mdasadullahsami2@gmail.com</span>
            </a>

            <div className="w-24 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8 lg:ml-0" />

            <p className="font-display font-bold text-xl tracking-widest text-white/80">
              MD ASADULLAH SAMI.
            </p>
            <p className="font-mono text-sm text-gray-500 mt-2">
              &copy; {currentYear} All rights reserved.
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
