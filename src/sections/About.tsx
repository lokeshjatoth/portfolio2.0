import { motion } from 'framer-motion';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { GlassCard } from '@/components/effects/GlassCard';
import { GraduationCap, Briefcase, Code2, MapPin } from 'lucide-react';

const highlights = [
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'IIITM Gwalior\nB.Tech IT + MBA\nCGPA: 8.01',
    color: '#00d4ff',
  },
  {
    icon: Briefcase,
    title: 'Experience',
    description: 'Full Stack Intern\nArohana Tech\nMarch - June 2025',
    color: '#6804ab',
  },
  {
    icon: Code2,
    title: 'Problem Solving',
    description: '600+ DSA Problems\nContest Rating: 1776\nTop 16% Globally',
    color: '#f7df1e',
  },
  {
    icon: MapPin,
    title: 'Location',
    description: 'Warangal, Telangana\nIndia',
    color: '#4a90d9',
  },
];

export function About() {
  return (
    <section id="about" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyber-purple/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="section-heading">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-purple to-cyber-cyan mx-auto rounded-full" />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Story Content */}
          <ScrollReveal direction="left" delay={0.2}>
            <GlassCard className="h-full">
              <h3 className="font-heading text-2xl font-semibold text-cyber-snow mb-6">
                My Story
              </h3>
              <div className="space-y-4 text-cyber-snow-80 leading-relaxed">
                <p>
                  Hello! I'm <span className="text-cyber-cyan font-medium">Jatoth Lokesh</span>, 
                  a passionate Full Stack Developer currently pursuing my B.Tech in IT with 
                  Integrated MBA at <span className="text-cyber-purple font-medium">IIITM Gwalior</span>.
                </p>
                <p>
                  My journey in tech started with a curiosity about how things work on the internet. 
                  That curiosity quickly evolved into a deep passion for building scalable web 
                  applications and solving complex problems through code.
                </p>
                <p>
                  During my internship at <span className="text-cyber-cyan font-medium">Arohana Tech</span>, 
                  I developed responsive SPAs using React and Vite, engineered Node.js/Express proxies 
                  for secure data routing, and collaborated with cross-functional teams to deliver 
                  modular, maintainable code.
                </p>
                <p>
                  When I'm not coding, you'll find me exploring new technologies, contributing to 
                  open-source projects, or solving algorithmic challenges on coding platforms. 
                  I believe in writing clean, efficient code and continuously learning to stay 
                  ahead in this ever-evolving tech landscape.
                </p>
              </div>
            </GlassCard>
          </ScrollReveal>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <ScrollReveal key={item.title} direction="right" delay={0.1 * (index + 1)}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <GlassCard className="h-full">
                    <div className="flex items-start gap-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor: `${item.color}20`,
                          border: `1px solid ${item.color}40`,
                        }}
                      >
                        <item.icon size={24} style={{ color: item.color }} />
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold text-cyber-snow mb-2">
                          {item.title}
                        </h4>
                        <p className="text-cyber-snow-80 text-sm whitespace-pre-line">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Stats Row */}
        <ScrollReveal className="mt-16" delay={0.4}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '600+', label: 'DSA Problems' },
              { value: '5+', label: 'Projects' },
              { value: '1776', label: 'Contest Rating' },
              { value: '8.01', label: 'CGPA' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center p-6 glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <motion.span
                  className="block text-3xl md:text-4xl font-heading font-bold gradient-text mb-2"
                  whileHover={{ scale: 1.1 }}
                >
                  {stat.value}
                </motion.span>
                <span className="text-cyber-snow-80 text-sm">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
