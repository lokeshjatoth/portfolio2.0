import { useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { GlassCard } from '@/components/effects/GlassCard';
import { NeonButton } from '@/components/effects/NeonButton';
import { Download, FileText, GraduationCap, Briefcase, Award, Code2 } from 'lucide-react';

const resumeHighlights = [
  {
    icon: GraduationCap,
    title: 'Education',
    items: ['IIITM Gwalior', 'B.Tech IT + MBA', 'CGPA: 8.01'],
  },
  {
    icon: Briefcase,
    title: 'Experience',
    items: ['Full Stack Intern', 'Arohana Tech', 'March - June 2025'],
  },
  {
    icon: Code2,
    title: 'Technical Skills',
    items: ['React, Next.js, Node.js', 'PostgreSQL, MongoDB', 'Docker, AWS'],
  },
  {
    icon: Award,
    title: 'Achievements',
    items: ['600+ DSA Problems', 'Contest Rating: 1776', 'Top 16% Globally'],
  },
];

export function Resume() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <section id="resume" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyber-purple/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="section-heading">Resume</h2>
          <p className="section-subheading max-w-2xl mx-auto">
            Download my resume to learn more about my experience, skills, and education.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-purple to-cyber-cyan mx-auto rounded-full mt-4" />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* PDF Viewer */}
          <ScrollReveal direction="left" className="lg:col-span-2">
            <GlassCard className="h-full min-h-[500px] md:min-h-[600px] p-0 overflow-hidden">
              <div className="relative w-full h-full min-h-[500px] md:min-h-[600px]">
                {isLoading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-cyber-black/50">
                    <motion.div
                      className="w-12 h-12 border-4 border-cyber-purple/30 border-t-cyber-purple rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                  </div>
                )}
                <iframe
                  src="/resume.pdf"
                  className="w-full h-full min-h-[500px] md:min-h-[600px]"
                  onLoad={() => setIsLoading(false)}
                  title="Resume PDF"
                />
              </div>
            </GlassCard>
          </ScrollReveal>

          {/* Resume Info */}
          <ScrollReveal direction="right" className="space-y-6">
            {/* Download Card */}
            <GlassCard>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-cyber-purple/20 border border-cyber-purple/40 flex items-center justify-center">
                  <FileText size={28} className="text-cyber-purple" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-cyber-snow text-lg">
                    My Resume
                  </h3>
                  <p className="text-cyber-snow-80 text-sm">PDF Format</p>
                </div>
              </div>
              <NeonButton
                href="/resume.pdf"
                variant="primary"
                icon={<Download size={18} />}
              >
                Download Resume
              </NeonButton>
            </GlassCard>

            {/* Highlights */}
            <div className="space-y-4">
              {resumeHighlights.map((section, index) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <GlassCard className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-cyber-purple/10 border border-cyber-purple/30 flex items-center justify-center flex-shrink-0">
                        <section.icon size={18} className="text-cyber-purple" />
                      </div>
                      <div>
                        <h4 className="font-heading font-medium text-cyber-snow mb-1">
                          {section.title}
                        </h4>
                        <ul className="space-y-0.5">
                          {section.items.map((item, i) => (
                            <li key={i} className="text-cyber-snow-80 text-sm">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
