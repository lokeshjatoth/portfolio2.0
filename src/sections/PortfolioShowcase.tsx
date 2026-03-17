import { motion } from 'framer-motion';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { GlassCard } from '@/components/effects/GlassCard';
import { NeonButton } from '@/components/effects/NeonButton';
import { ExternalLink, Sparkles, Zap, Palette, Cpu, Layers } from 'lucide-react';

const improvements = [
  {
    icon: Layers,
    title: '3D Interactive Elements',
    description: 'Added immersive 3D components using Three.js and React Three Fiber, including an animated code cube and skill sphere.',
    color: '#00d4ff',
  },
  {
    icon: Palette,
    title: 'Glassmorphism Design',
    description: 'Implemented a modern glassmorphism design system with backdrop blur, subtle borders, and neon glow effects.',
    color: '#6804ab',
  },
  {
    icon: Zap,
    title: 'Enhanced Animations',
    description: 'Smooth scroll-triggered animations, 3D card tilt effects, and physics-based interactions using Framer Motion.',
    color: '#f7df1e',
  },
  {
    icon: Cpu,
    title: 'Performance Optimized',
    description: 'GPU-accelerated animations, lazy loading, and optimized 3D assets for fast loading and smooth experience.',
    color: '#68a063',
  },
  {
    icon: Sparkles,
    title: 'Custom Cursor & Effects',
    description: 'Added a custom cursor with trail effect, particle backgrounds, and interactive hover states throughout.',
    color: '#9d4edd',
  },
];

export function PortfolioShowcase() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-purple/5 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="section-heading">Evolution of My Portfolio</h2>
          <p className="section-subheading max-w-2xl mx-auto">
            See how my portfolio has evolved from a simple design to this immersive, 
            interactive experience.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-purple to-cyber-cyan mx-auto rounded-full mt-4" />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Old Portfolio Preview */}
          <ScrollReveal direction="left">
            <div className="relative">
              <GlassCard className="p-2">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-cyber-black">
                  {/* Mockup of old portfolio */}
                  <div className="absolute inset-0 flex flex-col">
                    {/* Header */}
                    <div className="h-12 bg-gray-900 border-b border-gray-800 flex items-center px-4">
                      <div className="w-8 h-8 rounded-full bg-gray-700" />
                      <div className="ml-auto flex gap-4">
                        <div className="w-16 h-4 bg-gray-700 rounded" />
                        <div className="w-16 h-4 bg-gray-700 rounded" />
                        <div className="w-16 h-4 bg-gray-700 rounded" />
                      </div>
                    </div>
                    {/* Hero */}
                    <div className="flex-1 flex items-center justify-center p-8">
                      <div className="text-center">
                        <div className="w-48 h-8 bg-gray-800 rounded mb-4 mx-auto" />
                        <div className="w-64 h-4 bg-gray-800 rounded mb-2 mx-auto" />
                        <div className="w-56 h-4 bg-gray-800 rounded mx-auto" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-cyber-black/60 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-cyber-snow-80 text-lg mb-2">Previous Version</p>
                      <p className="text-cyber-snow/60 text-sm">Simple & Clean Design</p>
                    </div>
                  </div>
                </div>
              </GlassCard>
              
              {/* Arrow indicator */}
              <motion.div
                className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 hidden lg:block"
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <div className="w-12 h-12 rounded-full bg-cyber-purple flex items-center justify-center shadow-glow">
                  <span className="text-cyber-snow text-2xl">→</span>
                </div>
              </motion.div>
            </div>
          </ScrollReveal>

          {/* Improvements List */}
          <ScrollReveal direction="right">
            <div className="space-y-4">
              <h3 className="font-heading text-2xl font-semibold text-cyber-snow mb-6">
                What's New?
              </h3>
              
              {improvements.map((improvement, index) => (
                <motion.div
                  key={improvement.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-cyber-purple/20 
                           hover:border-cyber-purple/50 transition-all duration-300"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: `${improvement.color}20`,
                      border: `1px solid ${improvement.color}40`,
                    }}
                  >
                    <improvement.icon size={20} style={{ color: improvement.color }} />
                  </div>
                  <div>
                    <h4 className="font-heading font-medium text-cyber-snow mb-1">
                      {improvement.title}
                    </h4>
                    <p className="text-cyber-snow-80 text-sm">
                      {improvement.description}
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* View Old Portfolio Button */}
              <div className="pt-4">
                <NeonButton
                  href="https://portfolio-jatoth-lokeshs-projects.vercel.app/"
                  variant="outline"
                  icon={<ExternalLink size={18} />}
                >
                  View Previous Portfolio
                </NeonButton>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Comparison Stats */}
        <ScrollReveal className="mt-16" delay={0.3}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: '3D Elements', before: '0', after: '3+' },
              { label: 'Animation Types', before: '2', after: '10+' },
              { label: 'Interactive Features', before: '3', after: '15+' },
              { label: 'Design System', before: 'Basic', after: 'Advanced' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center p-6 glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <p className="text-cyber-snow-60 text-xs mb-2">{stat.label}</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-cyber-snow/40 text-lg line-through">{stat.before}</span>
                  <span className="text-2xl font-heading font-bold gradient-text">{stat.after}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
