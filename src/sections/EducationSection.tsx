import { motion } from 'framer-motion';
import { GraduationCap, School, BookOpen } from 'lucide-react';

const education = [
  {
    icon: GraduationCap,
    institution: 'Lovely Professional University',
    degree: 'B.Tech in Computer Science (AI/ML)',
    period: '2023 – 2027',
    score: 'CGPA: 7.4 / 10',
  },
  {
    icon: School,
    institution: 'Global International School',
    degree: 'Higher Secondary (XII) – Science',
    period: '2020 – 2022',
    score: 'Percentage: 67%',
  },
  {
    icon: BookOpen,
    institution: 'Delhi Public School',
    degree: 'Secondary (X)',
    period: '2019 – 2020',
    score: 'Percentage: 84%',
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="section-padding">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text inline-block mb-3">Education</h2>
          <div className="w-20 h-0.5 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-10">
            {education.map((item, i) => (
              <motion.div
                key={item.institution}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`relative flex items-start gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
              >
                <div className="hidden md:block md:w-1/2" />
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary glow-border z-10" />
                <div className="glass-card rounded-xl p-5 ml-12 md:ml-0 md:w-1/2">
                  <div className="flex items-center gap-3 mb-2">
                    <item.icon size={18} className="text-primary" />
                    <span className="text-xs text-primary font-mono">{item.period}</span>
                  </div>
                  <h3 className="font-display text-sm font-semibold text-foreground mb-1">{item.institution}</h3>
                  <p className="text-sm text-muted-foreground mb-1">{item.degree}</p>
                  <p className="text-xs text-primary font-mono">{item.score}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
