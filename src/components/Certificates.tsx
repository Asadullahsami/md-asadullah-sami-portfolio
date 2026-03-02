import { motion } from 'motion/react';
import { Award, Star, Globe, Shield, Zap, Video, Code } from 'lucide-react';

export default function Certificates() {
  const photos = [
    { id: 1, src: "/photo-1.jpg", caption: "U.S. Embassy Award Ceremony" },
    { id: 2, src: "/photo-2.jpg", caption: "National Earth Olympiad" },
    { id: 3, src: "/photo-3.jpg", caption: "Robotics Workshop" },
    { id: 4, src: "/photo-4.jpg", caption: "Conquest IQ Olympiad" }
  ];

  const certificates = [
    {
      title: "ENGLISH ACCESS MICROSCHOLARSHIP PROGRAM",
      subtext: "U.S. Embassy Dhaka – Certificate of Award.",
      quote: "A journey that built confidence, purpose, and a meeting with Ambassador Tracey Ann Jacobson. #ACCESSisSuccess.",
      icon: <Globe className="text-[#00ffff]" size={28} />,
      highlight: true,
      image: "/access-program.jpg" // Place your uploaded image in the public folder and name it access-program.jpg
    },
    {
      title: "CONQUEST IQ OLYMPIAD",
      subtext: "Certificate of Appreciation - All India Inter School Round. A Grade (89%+).",
      icon: <Star className="text-[#b74cf5]" size={24} />,
      highlight: false
    },
    {
      title: "NATIONAL EARTH OLYMPIAD (NEO) 2024",
      subtext: "Divisional Topper, National Round Qualifier & BYEI Green Day Alumnus.",
      icon: <Globe className="text-[#00ffff]" size={24} />,
      highlight: false
    },
    {
      title: "SOF INTERNATIONAL ENGLISH OLYMPIAD (IEO)",
      subtext: "International Rank 339 | School Rank 3. Certificate of Participation.",
      icon: <Award className="text-[#b74cf5]" size={24} />,
      highlight: false
    },
    {
      title: "SOF NATIONAL SCIENCE OLYMPIAD (NSO)",
      subtext: "International Rank 317 | School Rank 3. Excellence in Science.",
      icon: <Zap className="text-[#00ffff]" size={24} />,
      highlight: false
    },
    {
      title: "ARDUINO SCHOOL OF ROBOTICS WORKSHOP",
      subtext: "Bangladesh Robot Olympiad Committee & University of Dhaka. Hands-on mastery.",
      icon: <Code className="text-[#b74cf5]" size={24} />,
      highlight: false
    },
    {
      title: "DIGITAL VIDEO EDITOR (DVE)",
      subtext: "Certificate of Completion.",
      icon: <Video className="text-[#00ffff]" size={24} />,
      highlight: false
    }
  ];

  return (
    <section id="certificates" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Credentials & Recognition <span className="text-[#00ffff] font-mono text-2xl font-normal">//</span>
          </h2>
          <p className="font-mono text-gray-400 text-sm uppercase tracking-widest">The Trophies</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`glass-panel rounded-2xl relative overflow-hidden group transition-all duration-300 flex flex-col ${
                cert.highlight ? 'md:col-span-2 lg:col-span-2 border-[#00ffff]/30 neon-glow-cyan' : 'hover:border-[#b74cf5]/30 hover:neon-glow-purple'
              }`}
            >
              {cert.image && (
                <div className="w-full h-48 overflow-hidden border-b border-white/10 relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f0f] to-transparent z-10" />
                  <img 
                    src={cert.image} 
                    alt={cert.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 mix-blend-luminosity group-hover:mix-blend-normal"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl bg-white/5 border border-white/10 shrink-0 ${cert.highlight ? 'bg-[#00ffff]/10 border-[#00ffff]/20' : ''}`}>
                    {cert.icon}
                  </div>
                  <div>
                    <h3 className={`font-display font-bold text-white mb-2 ${cert.highlight ? 'text-xl md:text-2xl' : 'text-lg'}`}>
                      {cert.title}
                    </h3>
                    <p className="text-gray-400 font-sans text-sm leading-relaxed mb-3">
                      {cert.subtext}
                    </p>
                    {cert.quote && (
                      <div className="mt-4 p-4 rounded-lg bg-[#00ffff]/5 border-l-2 border-[#00ffff] text-[#00ffff]/90 font-mono text-sm italic">
                        "{cert.quote}"
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Moments & Memories Gallery */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-32 mb-12"
        >
          <h3 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
            Moments & Memories <span className="text-[#b74cf5] font-mono text-2xl font-normal">//</span>
          </h3>
          <p className="font-mono text-gray-400 text-sm uppercase tracking-widest">Event Gallery</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden aspect-square glass-panel"
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 mix-blend-luminosity group-hover:mix-blend-normal"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://picsum.photos/seed/cert${photo.id}/400/400`;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f0f] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-mono text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {photo.caption}
                </p>
              </div>
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#b74cf5]/50 rounded-2xl transition-colors duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
