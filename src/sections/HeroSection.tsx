import { motion } from 'framer-motion';
import { ArrowDown, FolderOpen, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';

const titles = ['AI/ML Student', 'Full stack developer', 'Deep Learning Enthusiast', 'Problem Solver'];

export default function HeroSection() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = titles[titleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(current.slice(0, text.length + 1));
        if (text.length === current.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setText(current.slice(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, isDeleting ? 40 : 80);
    return () => clearTimeout(timeout);
  }, [text, isDeleting, titleIndex]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center section-padding relative">
      <div className="container mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-primary/30 text-primary text-xs font-mono mb-8 tracking-wider">
            WELCOME TO MY PORTFOLIO
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold mb-4 text-foreground leading-tight">
            Hi, I'm <span className="gradient-text">Subham Patel</span>
          </h1>

          <div className="h-12 md:h-16 flex items-center justify-center">
            <span className="text-xl md:text-3xl font-display text-primary glow-text">
              {text}
              <span className="animate-pulse-glow">|</span>
            </span>
          </div>

          <p className="text-muted-foreground max-w-xl mx-auto mt-4 mb-10 text-base md:text-lg">
            Building intelligent solutions with data and code. Passionate about pushing the boundaries of artificial intelligence.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-medium flex items-center gap-2 hover-glow text-sm"
            >
              <FolderOpen size={16} />
              View Projects
            </a>
            <a
              href="#contact"
              className="px-8 py-3.5 rounded-xl glass text-foreground font-medium flex items-center gap-2 hover-glow text-sm"
            >
              <Mail size={16} />
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowDown size={20} className="animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
