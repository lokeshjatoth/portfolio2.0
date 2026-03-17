import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Twitter, Heart } from 'lucide-react';

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/lokeshjatoth', icon: Github },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/lokesh-jatoth-969347262', icon: Linkedin },
  { name: 'Twitter', href: '#', icon: Twitter },
  { name: 'Email', href: 'mailto:lokeshjatothit@gmail.com', icon: Mail },
];

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export function Footer() {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="relative bg-cyber-black border-t border-cyber-purple/20">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-cyber-purple/5 to-transparent pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
          {/* Brand */}
          <div className="space-y-4">
            <motion.a
              href="#home"
              className="inline-block font-heading font-bold text-2xl"
              whileHover={{ scale: 1.05 }}
              onClick={(e) => handleLinkClick(e, '#home')}
            >
              <span className="gradient-text">Jatoth Lokesh</span>
            </motion.a>
            <p className="text-cyber-snow-80 text-sm leading-relaxed">
              Full Stack Developer passionate about building scalable digital experiences 
              and solving complex problems through code.
            </p>
            <p className="text-cyber-snow/60 text-xs">
              IIITM Gwalior | B.Tech IT + MBA
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-cyber-snow text-lg">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    className="text-cyber-snow-80 hover:text-cyber-purple transition-colors duration-300 text-sm inline-block"
                    onClick={(e) => handleLinkClick(e, link.href)}
                    whileHover={{ x: 5 }}
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-cyber-snow text-lg">
              Connect With Me
            </h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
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
            </div>
            <p className="text-cyber-snow/60 text-sm">
              lokeshjatothit@gmail.com
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-cyber-purple/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-cyber-snow/60 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Jatoth Lokesh. All rights reserved.
            </p>
            <p className="text-cyber-snow/60 text-sm flex items-center gap-1">
              Made with <Heart size={14} className="text-cyber-purple fill-cyber-purple" /> and lots of coffee
            </p>
          </div>
          
          {/* Easter egg for recruiters */}
          <p className="mt-4 text-center text-cyber-snow/30 text-xs">
            🎯 Psst... Recruiters! Check out my GitHub for more code samples. 
            Bonus: I write clean, documented code! 🚀
          </p>
        </div>
      </div>
    </footer>
  );
}
