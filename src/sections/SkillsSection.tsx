import { motion } from 'framer-motion';

const technicalSkills = [
  { name: 'Python', level: 92 },
  { name: 'TensorFlow / PyTorch', level: 85 },
  { name: 'Machine Learning', level: 88 },
  { name: 'React / TypeScript', level: 80 },
  { name: 'Data Analysis (Pandas, NumPy)', level: 90 },
  { name: 'SQL & NoSQL Databases', level: 78 },
  { name: 'Computer Vision (OpenCV)', level: 75 },
  { name: 'NLP / Transformers', level: 82 },
];

const softSkills = [
  'Problem Solving', 'Critical Thinking', 'Team Collaboration',
  'Communication', 'Research', 'Adaptability',
];

export default function SkillsSection() {
  return (
    <section id="skills" className="section-padding">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text inline-block mb-3">Skills</h2>
          <div className="w-20 h-0.5 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="font-display text-lg text-foreground mb-6">Technical Skills</h3>
            <div className="space-y-5">
              {technicalSkills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-foreground">{skill.name}</span>
                    <span className="text-primary font-mono text-xs">{skill.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 + i * 0.08 }}
                      className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg text-foreground mb-6">Soft Skills</h3>
            <div className="grid grid-cols-2 gap-3">
              {softSkills.map((skill, i) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="glass-card rounded-xl p-4 text-center cursor-default"
                >
                  <span className="text-sm text-foreground">{skill}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
