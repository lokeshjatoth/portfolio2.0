import { useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { GlassCard } from '@/components/effects/GlassCard';
import { Typewriter } from '@/components/animations/Typewriter';
import { Github, Linkedin, Mail, Twitter, Send, MapPin, Phone } from 'lucide-react';

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/lokeshjatoth', icon: Github },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/lokesh-jatoth-969347262', icon: Linkedin },
  { name: 'Twitter', href: '#', icon: Twitter },
  { name: 'Email', href: 'mailto:lokeshjatothit@gmail.com', icon: Mail },
];

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-cyber-purple/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="section-heading">Get In Touch</h2>
          <p className="section-subheading max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from you!
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-purple to-cyber-cyan mx-auto rounded-full mt-4" />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <ScrollReveal direction="left">
            <GlassCard>
              <h3 className="font-heading text-2xl font-semibold text-cyber-snow mb-6">
                Send a Message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Input */}
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-cyber-purple/30 rounded-lg px-4 py-3 text-cyber-snow 
                             placeholder-transparent focus:outline-none focus:border-cyber-purple focus:shadow-glow 
                             transition-all duration-300 peer"
                    placeholder="Name"
                    id="name"
                  />
                  <label
                    htmlFor="name"
                    className="absolute left-4 top-3 text-cyber-snow/50 text-sm transition-all duration-300 
                             peer-focus:-top-2.5 peer-focus:left-3 peer-focus:text-xs peer-focus:text-cyber-purple peer-focus:bg-cyber-black peer-focus:px-1
                             peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-cyber-black peer-[:not(:placeholder-shown)]:px-1"
                  >
                    Your Name
                  </label>
                </div>

                {/* Email Input */}
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-cyber-purple/30 rounded-lg px-4 py-3 text-cyber-snow 
                             placeholder-transparent focus:outline-none focus:border-cyber-purple focus:shadow-glow 
                             transition-all duration-300 peer"
                    placeholder="Email"
                    id="email"
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-4 top-3 text-cyber-snow/50 text-sm transition-all duration-300 
                             peer-focus:-top-2.5 peer-focus:left-3 peer-focus:text-xs peer-focus:text-cyber-purple peer-focus:bg-cyber-black peer-focus:px-1
                             peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-cyber-black peer-[:not(:placeholder-shown)]:px-1"
                  >
                    Your Email
                  </label>
                </div>

                {/* Message Input */}
                <div className="relative">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full bg-white/5 border border-cyber-purple/30 rounded-lg px-4 py-3 text-cyber-snow 
                             placeholder-transparent focus:outline-none focus:border-cyber-purple focus:shadow-glow 
                             transition-all duration-300 peer resize-none"
                    placeholder="Message"
                    id="message"
                  />
                  <label
                    htmlFor="message"
                    className="absolute left-4 top-3 text-cyber-snow/50 text-sm transition-all duration-300 
                             peer-focus:-top-2.5 peer-focus:left-3 peer-focus:text-xs peer-focus:text-cyber-purple peer-focus:bg-cyber-black peer-focus:px-1
                             peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-cyber-black peer-[:not(:placeholder-shown)]:px-1"
                  >
                    Your Message
                  </label>
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-6 rounded-lg bg-cyber-purple text-cyber-snow font-medium
                           flex items-center justify-center gap-2
                           hover:shadow-glow-lg transition-all duration-300
                           disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    <motion.div
                      className="w-5 h-5 border-2 border-cyber-snow/30 border-t-cyber-snow rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                  ) : isSubmitted ? (
                    <>
                      <span>Message Sent!</span>
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      >
                        ✓
                      </motion.span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={18} />
                    </>
                  )}
                </motion.button>
              </form>
            </GlassCard>
          </ScrollReveal>

          {/* Contact Info */}
          <ScrollReveal direction="right" className="space-y-6">
            {/* Terminal-style intro */}
            <GlassCard className="font-mono text-sm">
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-cyber-purple/20">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-2 text-cyber-snow/60">contact.sh</span>
              </div>
              <div className="space-y-2 text-cyber-snow-80">
                <p>
                  <span className="text-cyber-purple">$</span>{' '}
                  <Typewriter text="whoami" delay={500} speed={100} />
                </p>
                <p className="text-cyber-cyan">
                  Jatoth Lokesh - Full Stack Developer
                </p>
                <p>
                  <span className="text-cyber-purple">$</span>{' '}
                  <Typewriter text="contact --info" delay={1500} speed={80} />
                </p>
              </div>
            </GlassCard>

            {/* Contact Details */}
            <div className="space-y-4">
              <motion.div
                className="flex items-center gap-4 p-4 glass-card"
                whileHover={{ scale: 1.02, x: 5 }}
              >
                <div className="w-12 h-12 rounded-lg bg-cyber-purple/10 border border-cyber-purple/30 flex items-center justify-center">
                  <Mail size={20} className="text-cyber-purple" />
                </div>
                <div>
                  <p className="text-cyber-snow-60 text-sm">Email</p>
                  <a
                    href="mailto:lokeshjatothit@gmail.com"
                    className="text-cyber-snow hover:text-cyber-purple transition-colors"
                  >
                    lokeshjatothit@gmail.com
                  </a>
                </div>
              </motion.div>

              <motion.div
                className="flex items-center gap-4 p-4 glass-card"
                whileHover={{ scale: 1.02, x: 5 }}
              >
                <div className="w-12 h-12 rounded-lg bg-cyber-purple/10 border border-cyber-purple/30 flex items-center justify-center">
                  <Phone size={20} className="text-cyber-purple" />
                </div>
                <div>
                  <p className="text-cyber-snow-60 text-sm">Phone</p>
                  <a
                    href="tel:+919963407902"
                    className="text-cyber-snow hover:text-cyber-purple transition-colors"
                  >
                    +91-9963407902
                  </a>
                </div>
              </motion.div>

              <motion.div
                className="flex items-center gap-4 p-4 glass-card"
                whileHover={{ scale: 1.02, x: 5 }}
              >
                <div className="w-12 h-12 rounded-lg bg-cyber-purple/10 border border-cyber-purple/30 flex items-center justify-center">
                  <MapPin size={20} className="text-cyber-purple" />
                </div>
                <div>
                  <p className="text-cyber-snow-60 text-sm">Location</p>
                  <p className="text-cyber-snow">Warangal, Telangana, India</p>
                </div>
              </motion.div>
            </div>

            {/* Social Links */}
            <div className="pt-4">
              <p className="text-cyber-snow-60 text-sm mb-4">Connect with me</p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="w-12 h-12 rounded-xl bg-cyber-purple/10 border border-cyber-purple/30 
                             flex items-center justify-center text-cyber-snow-80 
                             hover:text-cyber-purple hover:border-cyber-purple hover:shadow-glow
                             transition-all duration-300"
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.name}
                  >
                    <social.icon size={22} />
                  </motion.a>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
