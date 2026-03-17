import { useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { SkillSphere } from '@/components/three/SkillSphere';
import { GlassCard } from '@/components/effects/GlassCard';

const skillCategories = [
  {
    name: 'Languages',
    skills: [
      { name: 'JavaScript', level: 90 },
      { name: 'TypeScript', level: 85 },
      { name: 'C++', level: 80 },
      { name: 'Python', level: 75 },
      { name: 'Java', level: 70 },
      { name: 'C', level: 75 },
    ],
    color: '#f7df1e',
  },
  {
    name: 'Frontend',
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'Next.js', level: 85 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'Redux Toolkit', level: 80 },
      { name: 'HTML/CSS', level: 95 },
    ],
    color: '#00d4ff',
  },
  {
    name: 'Backend',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Express.js', level: 85 },
      { name: 'Hono', level: 80 },
      { name: 'Socket.io', level: 75 },
    ],
    color: '#68a063',
  },
  {
    name: 'Database',
    skills: [
      { name: 'PostgreSQL', level: 85 },
      { name: 'MongoDB', level: 80 },
      { name: 'Redis', level: 75 },
      { name: 'Prisma ORM', level: 85 },
      { name: 'SQL', level: 80 },
    ],
    color: '#336791',
  },
  {
    name: 'DevOps',
    skills: [
      { name: 'Docker', level: 80 },
      { name: 'Kubernetes', level: 70 },
      { name: 'AWS', level: 75 },
      { name: 'GitHub Actions', level: 80 },
      { name: 'Nginx', level: 70 },
    ],
    color: '#ff6b6b',
  },
  {
    name: 'Tools',
    skills: [
      { name: 'Git', level: 90 },
      { name: 'GitHub', level: 90 },
      { name: 'Postman', level: 85 },
      { name: 'Figma', level: 75 },
      { name: 'Turborepo', level: 70 },
    ],
    color: '#9d4edd',
  },
];

export function Skills() {
  const [activeCategory, setActiveCategory] = useState('Languages');

  const activeSkills = skillCategories.find((cat) => cat.name === activeCategory)?.skills || [];
  const activeColor = skillCategories.find((cat) => cat.name === activeCategory)?.color || '#6804ab';

  return (
    <section id="skills" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyber-purple/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="section-heading">Technical Skills</h2>
          <p className="section-subheading max-w-2xl mx-auto">
            A comprehensive toolkit of technologies I've mastered through projects, 
            internships, and continuous learning.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-purple to-cyber-cyan mx-auto rounded-full mt-4" />
        </ScrollReveal>

        {/* 3D Skill Sphere */}
        <ScrollReveal className="mb-16">
          <div className="h-[400px] md:h-[500px]">
            <SkillSphere />
          </div>
        </ScrollReveal>

        {/* Category Tabs */}
        <ScrollReveal delay={0.2}>
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {skillCategories.map((category) => (
              <motion.button
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                className={`px-5 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                  activeCategory === category.name
                    ? 'text-cyber-snow shadow-glow'
                    : 'text-cyber-snow-80 hover:text-cyber-snow border border-cyber-purple/30 hover:border-cyber-purple/60'
                }`}
                style={{
                  backgroundColor:
                    activeCategory === category.name ? `${category.color}30` : 'transparent',
                  borderColor:
                    activeCategory === category.name ? category.color : undefined,
                  boxShadow:
                    activeCategory === category.name ? `0 0 20px ${category.color}40` : undefined,
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.name}
              </motion.button>
            ))}
          </div>
        </ScrollReveal>

        {/* Skills Grid */}
        <ScrollReveal delay={0.3}>
          <GlassCard>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="space-y-2"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-cyber-snow font-medium">{skill.name}</span>
                    <span className="text-cyber-snow-80 text-sm">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-cyber-purple/20 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: activeColor }}
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: index * 0.1 + 0.3, ease: 'easeOut' }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </ScrollReveal>

        {/* Tech Stack Summary */}
        <ScrollReveal className="mt-16" delay={0.4}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {skillCategories.map((category) => (
              <motion.div
                key={category.name}
                className="text-center p-4 glass-card"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className="w-10 h-10 rounded-lg mx-auto mb-3 flex items-center justify-center"
                  style={{
                    backgroundColor: `${category.color}20`,
                    border: `1px solid ${category.color}40`,
                  }}
                >
                  <span
                    className="text-lg font-bold"
                    style={{ color: category.color }}
                  >
                    {category.skills.length}
                  </span>
                </div>
                <span className="text-cyber-snow-80 text-sm">{category.name}</span>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
