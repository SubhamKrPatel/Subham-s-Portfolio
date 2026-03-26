import { motion } from 'framer-motion';
import { Code, Database, Sparkles, Brain } from 'lucide-react';

const highlights = [
  { icon: Brain, label: 'Machine Learning' },
  { icon: Code, label: 'Full Stack Dev' },
  { icon: Database, label: 'Computer Vision' },
  { icon: Sparkles, label: 'Deep Learning' },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text inline-block mb-3">About Me</h2>
          <div className="w-20 h-0.5 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-72 md:h-72">
              {/* Decorative rotating background */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/30 to-secondary/30 rotate-6" />
              {/* Glowing ring */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary/40 to-secondary/40 blur-md opacity-60" />
              {/* Photo card */}
              <div className="absolute inset-0 rounded-2xl border border-primary/30 overflow-hidden">
                <img
                  src="/profile.png"
                  alt="Subham Kr Patel"
                  className="w-full h-full object-cover object-top"
                />
                {/* Subtle shimmer overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-muted-foreground leading-relaxed mb-6">
              I'm a passionate AI/ML student dedicated to solving complex problems through data-driven solutions.
              With expertise in machine learning, deep learning, and full-stack development, I build intelligent
              systems that make a real impact. Currently exploring cutting-edge research in natural language
              processing and computer vision.My approach combines practical engineering expertise with a strong
              design sensibility, ensuring that every tool I build is not only technically robust but also
              enjoyable and efficient to use.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="glass-card rounded-xl p-4 flex items-center gap-3"
                >
                  <item.icon size={18} className="text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
