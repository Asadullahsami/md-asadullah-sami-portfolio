import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Formation', href: '#education' },
    { name: 'Innovations', href: '#projects' },
    { name: 'Credentials', href: '#certificates' },
    { name: 'Connect', href: '#connect' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
      const startPosition = window.pageYOffset;
      const distance = targetPosition - startPosition;
      const duration = 800;
      let start: number | null = null;

      const step = (timestamp: number) => {
        if (!start) start = timestamp;
        const progress = timestamp - start;
        const easeInOutCubic = progress < duration / 2
          ? 4 * Math.pow(progress / duration, 3)
          : 1 - Math.pow(-2 * progress / duration + 2, 3) / 2;
          
        window.scrollTo(0, startPosition + distance * easeInOutCubic);
        
        if (progress < duration) {
          window.requestAnimationFrame(step);
        } else {
          window.scrollTo(0, targetPosition);
        }
      };

      window.requestAnimationFrame(step);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0a0f0f]/80 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="font-display font-bold text-xl tracking-tighter text-white hover:text-[#00ffff] transition-colors">
          SAMI<span className="text-[#00ffff]">.</span>
        </a>
        
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="text-sm font-mono text-gray-400 hover:text-[#00ffff] hover:neon-text-cyan transition-all"
            >
              // {link.name}
            </a>
          ))}
        </div>
        
        {/* Mobile menu button could go here, keeping it simple for now */}
        <div className="md:hidden">
          <button className="text-white hover:text-[#00ffff]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
