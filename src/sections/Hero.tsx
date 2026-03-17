import { motion } from 'framer-motion';
import { CodeCube } from '@/components/three/CodeCube';
import { NeonButton } from '@/components/effects/NeonButton';
import { Github, Linkedin, Mail, Download, ChevronDown } from 'lucide-react';

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/lokeshjatoth', icon: Github },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/lokesh-jatoth-969347262', icon: Linkedin },
  { name: 'Email', href: 'mailto:lokeshjatothit@gmail.com', icon: Mail },
];

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: 'easeOut' as const,
      },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-hero-gradient" />
      
      {/* Animated particles background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyber-purple/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* 3D Code Cube */}
          <motion.div
            className="order-2 lg:order-1"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <CodeCube />
          </motion.div>

          {/* Content */}
          <motion.div
            className="order-1 lg:order-2 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Greeting */}
            <motion.p
              variants={itemVariants}
              className="text-cyber-snow-80 text-lg md:text-xl mb-2"
            >
              Hi, I'm
            </motion.p>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
            >
              <span className="gradient-text">Jatoth Lokesh</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-cyber-cyan text-xl md:text-2xl font-medium mb-6"
            >
              Building scalable & creative digital experiences
            </motion.p>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-cyber-snow-80 text-base md:text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0"
            >
              A passionate Full Stack Developer from IIITM Gwalior with expertise in 
              modern web technologies, DevOps practices, and problem-solving through 
              Data Structures & Algorithms.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
            >
              <NeonButton href="#projects" variant="primary">
                View My Work
              </NeonButton>
              <NeonButton href="/resume.pdf" variant="outline" icon={<Download size={18} />}>
                Download Resume
              </NeonButton>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex gap-4 justify-center lg:justify-start">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-cyber-purple/10 border border-cyber-purple/30 
                           flex items-center justify-center text-cyber-snow-80 
                           hover:text-cyber-purple hover:border-cyber-purple hover:shadow-glow
                           transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.name}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        <motion.a
          href="#about"
          className="flex flex-col items-center text-cyber-snow-60 hover:text-cyber-purple transition-colors"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span className="text-sm mb-2">Scroll Down</span>
          <ChevronDown size={20} />
        </motion.a>
      </motion.div>
    </section>
  );
}
