import { motion } from 'motion/react';
import { BookOpen, GraduationCap, Users, Trophy, Megaphone, PenTool, Heart } from 'lucide-react';

export default function Education() {
  const educationData = [
    {
      institution: "BAF Shaheen College Kurmitola",
      grades: "11 - 12",
      description: "Forging discipline and technical prowess through leadership in robotics and sports.",
      activities: [
        { icon: <Users size={14} />, text: "Robotics Club Lead" },
        { icon: <BookOpen size={14} />, text: "IT Club" },
        { icon: <Trophy size={14} />, text: "Football Club" }
      ],
      current: true
    },
    {
      institution: "Milestone School and College",
      grades: "Science, 2023 - 2025",
      description: "Built a foundation of leadership, creativity, and empathy through academic and extracurricular excellence.",
      activities: [
        { icon: <Megaphone size={14} />, text: "Event Leadership" },
        { icon: <PenTool size={14} />, text: "Creative Writing" },
        { icon: <Users size={14} />, text: "Cultural Programs" },
        { icon: <Heart size={14} />, text: "Community Service" }
      ],
      current: false
    }
  ];

  return (
    <section id="education" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Formation <span className="text-[#00ffff] font-mono text-2xl font-normal">//</span>
          </h2>
          <p className="font-mono text-gray-400 text-sm uppercase tracking-widest">Base of Operations</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`glass-panel p-8 rounded-2xl relative overflow-hidden group hover:border-[#00ffff]/30 transition-colors duration-500`}
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${edu.current ? 'from-[#00ffff]/20' : 'from-[#b74cf5]/20'} to-transparent rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white mb-2">{edu.institution}</h3>
                  <div className="flex items-center text-[#00ffff] font-mono text-sm">
                    <GraduationCap size={16} className="mr-2" />
                    {edu.grades}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {edu.activities.map((activity, actIndex) => (
                  <span 
                    key={actIndex} 
                    className="inline-flex items-center px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-gray-300 hover:bg-[#00ffff]/10 hover:border-[#00ffff]/30 hover:text-[#00ffff] transition-colors"
                  >
                    <span className="mr-1.5">{activity.icon}</span>
                    {activity.text}
                  </span>
                ))}
              </div>

              <p className="text-gray-400 font-sans leading-relaxed border-l-2 border-[#00ffff]/50 pl-4">
                "{edu.description}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
