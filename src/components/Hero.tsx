import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const roles = [
    "Software Co-Lead, RoboBoat",
    "Web Developer",
    "Robotics Enthusiast",
    "Student Leader"
  ];
  const [currentRole, setCurrentRole] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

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

  useEffect(() => {
    const handleTyping = () => {
      const fullText = roles[roleIndex];
      
      if (isDeleting) {
        setCurrentRole(fullText.substring(0, currentRole.length - 1));
        setTypingSpeed(50);
      } else {
        setCurrentRole(fullText.substring(0, currentRole.length + 1));
        setTypingSpeed(150);
      }

      if (!isDeleting && currentRole === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && currentRole === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentRole, isDeleting, roleIndex, roles, typingSpeed]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background SVG / 3D Element */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-10 pointer-events-none">
        <motion.svg 
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          width="800" height="800" viewBox="0 0 24 24" fill="none" stroke="#00ffff" strokeWidth="0.2" strokeLinecap="round" strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="2" x2="12" y2="22"></line>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
          <path d="M2 12h20"></path>
        </motion.svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-start"
        >
          <div className="inline-block mb-4 px-3 py-1 rounded-full border border-[#00ffff]/30 bg-[#00ffff]/5 text-[#00ffff] font-mono text-xs uppercase tracking-widest">
            System Online //
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none mb-6">
            MD ASADULLAH<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ffff] to-[#b74cf5]">SAMI</span>
            <motion.span 
              animate={{ opacity: [1, 0] }} 
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="inline-block w-4 h-[1em] bg-[#00ffff] ml-2 align-middle"
            />
          </h1>
          
          <div className="h-8 mb-8">
            <p className="font-mono text-lg md:text-xl text-gray-400">
              &gt; {currentRole}
              <span className="animate-pulse">_</span>
            </p>
          </div>
          
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#projects"
            onClick={(e) => handleScrollTo(e, '#projects')}
            className="group relative inline-flex items-center justify-center px-8 py-4 font-mono font-bold text-white bg-transparent border border-[#00ffff]/50 rounded-sm overflow-hidden neon-glow-cyan transition-all duration-300 hover:bg-[#00ffff]/10"
          >
            <span className="mr-2">View My Work</span>
            <ArrowDown size={18} className="group-hover:translate-y-1 transition-transform" />
          </motion.a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex justify-center lg:justify-end relative"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-2 border border-[#00ffff]/30 neon-glow-cyan">
            <div className="absolute inset-0 rounded-full border border-[#b74cf5]/30 animate-[spin_10s_linear_infinite]" />
            <div className="absolute inset-2 rounded-full border border-dashed border-[#00ffff]/20 animate-[spin_15s_linear_infinite_reverse]" />
            <div className="w-full h-full rounded-full overflow-hidden bg-[#0b1215] flex items-center justify-center relative">
              {/* Fallback image if actual profile isn't available */}
              <img 
                src="/profile.jpg" 
                alt="MD Asadullah Sami" 
                className="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://picsum.photos/seed/sami/400/400";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#00ffff]/20 to-transparent mix-blend-overlay"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
