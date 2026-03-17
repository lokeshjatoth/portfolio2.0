import { motion } from 'framer-motion';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { TiltCard } from '@/components/effects/TiltCard';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Uptime Monitor (BetterStack)',
    description:
      'A scalable distributed uptime monitoring system using Turborepo. Features real-time website availability and latency tracking with a Producer-Consumer architecture using Redis Streams. Includes a Next.js dashboard with live updates and E2E testing.',
    techStack: ['Next.js', 'Express', 'Redis', 'Prisma', 'PostgreSQL', 'Bun'],
    liveUrl: '#',
    githubUrl: '#',
    color: '#00d4ff',
  },
  {
    title: 'Medium Blog App',
    description:
      'A full-stack serverless blogging platform deployed on Cloudflare Workers. Features edge-first architecture with Hono and Prisma ORM, robust input validation with Zod, and a fully responsive UI optimized for all devices.',
    techStack: ['React', 'TypeScript', 'Hono', 'PostgreSQL', 'Prisma', 'Cloudflare'],
    liveUrl: '#',
    githubUrl: '#',
    color: '#6804ab',
  },
  {
    title: 'E-Learning Platform',
    description:
      'A comprehensive e-learning platform with course creation, enrollment, and payment integration. Features secure authentication, progress tracking, Razorpay payments, and cloud storage with Cloudinary.',
    techStack: ['React', 'Redux', 'Node.js', 'Express', 'MongoDB', 'Razorpay'],
    liveUrl: '#',
    githubUrl: '#',
    color: '#f7df1e',
  },
  {
    title: 'Event Management System',
    description:
      'A RESTful API for event management with full CRUD operations. Integrates seamlessly with frontend applications and provides comprehensive event creation, registration, and management capabilities.',
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'React', 'JWT'],
    liveUrl: '#',
    githubUrl: '#',
    color: '#68a063',
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyber-purple/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="section-heading">Featured Projects</h2>
          <p className="section-subheading max-w-2xl mx-auto">
            A selection of my recent work showcasing full-stack development, 
            system design, and problem-solving skills.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-purple to-cyber-cyan mx-auto rounded-full mt-4" />
        </ScrollReveal>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 0.15}>
              <TiltCard tiltAmount={8} glowColor={`${project.color}40`}>
                <div className="glass-card p-6 h-full flex flex-col">
                  {/* Project Header */}
                  <div className="flex items-start justify-between mb-4">
                    <h3
                      className="font-heading text-xl font-semibold"
                      style={{ color: project.color }}
                    >
                      {project.title}
                    </h3>
                    <div className="flex gap-2">
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-lg bg-cyber-purple/10 border border-cyber-purple/30 
                                 flex items-center justify-center text-cyber-snow-80 
                                 hover:text-cyber-purple hover:border-cyber-purple transition-all duration-300"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        aria-label="View GitHub"
                      >
                        <Github size={16} />
                      </motion.a>
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-lg bg-cyber-purple/10 border border-cyber-purple/30 
                                 flex items-center justify-center text-cyber-snow-80 
                                 hover:text-cyber-purple hover:border-cyber-purple transition-all duration-300"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        aria-label="View Live Demo"
                      >
                        <ExternalLink size={16} />
                      </motion.a>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-cyber-snow-80 text-sm leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="text-xs px-2 py-1 rounded-md"
                        style={{
                          backgroundColor: `${project.color}15`,
                          color: project.color,
                          borderColor: `${project.color}30`,
                        }}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>

        {/* View More CTA */}
        <ScrollReveal className="text-center mt-12" delay={0.4}>
          <motion.a
            href="https://github.com/lokeshjatoth"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg border border-cyber-purple/50 
                     text-cyber-snow hover:bg-cyber-purple/20 hover:shadow-glow transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github size={18} />
            <span>View More on GitHub</span>
          </motion.a>
        </ScrollReveal>
      </div>
    </section>
  );
}
