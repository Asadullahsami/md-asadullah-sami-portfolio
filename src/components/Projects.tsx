import { motion } from 'motion/react';
import { ExternalLink, Code2, Cpu, Terminal } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "RoboBoat 2026 – Team Joljan",
      role: "Software Co-Lead, Dreams of Bangladesh",
      description: "Leading software development for an Autonomous Surface Vehicle to tackle real-world marine challenges. Architecting autonomy logic and bridging the gap between complex hardware and reliable, competition-ready code.",
      tags: ["Python", "C++", "ROS (conceptual)", "Computer Vision", "System Integration"],
      link: "#",
      linkText: "View Case Study",
      large: true,
      icon: <Cpu className="text-[#00ffff]" size={24} />,
      coverImage: "/roboboat-2026.jpeg" // Place your uploaded image in the public folder and name it roboboat-2026.jpeg
    },
    {
      id: 2,
      title: "Team Website – Dreams of Bangladesh",
      role: "Website Co-Lead & Developer",
      description: "Designed and engineered the team's digital presence, translating complex technical progress into a professional, engaging story for judges, sponsors, and the world.",
      tags: ["HTML/CSS", "JavaScript", "UI/UX Design", "Web Performance"],
      link: "#",
      linkText: "View Site",
      large: false,
      icon: <Code2 className="text-[#b74cf5]" size={24} />
    },
    {
      id: 3,
      title: "Embedded Systems & Arduino",
      role: "Hardware & Software Integration",
      description: "Hands-on mastery of microcontrollers and sensors through intensive workshops. Built automated systems and deepened understanding of the hardware-software interface.",
      tags: ["Arduino", "C", "Sensor Integration", "Circuit Design"],
      link: null,
      large: false,
      icon: <Cpu className="text-[#00ffff]" size={24} />,
      bgImage: "https://picsum.photos/seed/arduino/400/300"
    },
    {
      id: 4,
      title: "Python Practice & Problem Solving",
      role: "Algorithmic Thinking",
      description: "A continuous journey of algorithmic thinking. Solving logical problems and building a strong foundation in one of robotics' most essential languages.",
      tags: ["Python", "Algorithms", "Data Structures", "Problem Solving"],
      link: null,
      large: false,
      icon: <Terminal className="text-[#b74cf5]" size={24} />
    }
  ];

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Innovations <span className="text-[#00ffff] font-mono text-2xl font-normal">//</span>
          </h2>
          <p className="font-mono text-gray-400 text-sm uppercase tracking-widest">Core Projects</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`glass-panel rounded-2xl overflow-hidden group relative flex flex-col ${
                project.large ? 'md:col-span-2 lg:col-span-2 row-span-2' : 'col-span-1'
              }`}
            >
              {project.bgImage && !project.coverImage && (
                <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500">
                  <img src={project.bgImage} alt={project.title} className="w-full h-full object-cover mix-blend-luminosity" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f0f] via-[#0a0f0f]/80 to-transparent" />
                </div>
              )}

              {project.coverImage && (
                <div className="w-full relative overflow-hidden shrink-0 bg-black/50">
                  <img 
                    src={project.coverImage} 
                    alt={project.title} 
                    className="w-full h-auto block group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f0f] to-transparent opacity-80 z-10 pointer-events-none" />
                </div>
              )}
              
              <div className="relative z-10 p-8 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md">
                    {project.icon}
                  </div>
                  <div className="flex flex-col items-end gap-4">
                    {project.link && (
                      <a 
                        href={project.link} 
                        className="text-gray-400 hover:text-[#00ffff] transition-colors flex items-center gap-2 text-sm font-mono bg-[#0a0f0f]/50 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/5"
                      >
                        {project.linkText} <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="mt-auto">
                  <h3 className={`font-display font-bold text-white mb-2 ${project.large ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>
                    {project.title}
                  </h3>
                  <p className="text-[#00ffff] font-mono text-sm mb-4">
                    &gt; {project.role}
                  </p>
                  <p className={`text-gray-400 font-sans leading-relaxed mb-6 ${project.large ? 'text-lg' : 'text-base'}`}>
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex} 
                        className="px-3 py-1 text-xs font-mono rounded-full bg-[#00ffff]/10 text-[#00ffff] border border-[#00ffff]/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#00ffff]/30 rounded-2xl transition-colors duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
