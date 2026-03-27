import { motion } from 'framer-motion';

const techCategories = [
  {
    label: 'Languages',
    emoji: '💻',
    color: '#3b82f6',
    skills: [
      { name: 'Python',  icon: '🐍' },
      { name: 'C++',     icon: '⚡' },
      { name: 'Java',    icon: '☕' },
    ],
  },
  {
    label: 'Frameworks & Libraries',
    emoji: '⚛️',
    color: '#06b6d4',
    skills: [
      { name: 'React',   icon: '⚛️' },
      { name: 'Node.js', icon: '🟢' },
      { name: 'Express', icon: '🚂' },
    ],
  },
  {
    label: 'ML / AI',
    emoji: '🤖',
    color: '#8b5cf6',
    skills: [
      { name: 'Machine Learning',       icon: '🤖' },
      { name: 'TensorFlow / PyTorch',   icon: '🔥' },
      { name: 'NLP / Transformers',     icon: '🧠' },
      { name: 'Data Analysis',          icon: '📊' },
      { name: 'Computer Vision',        icon: '👁️' },
    ],
  },
  {
    label: 'Databases',
    emoji: '🗄️',
    color: '#10b981',
    skills: [
      { name: 'MongoDB', icon: '🍃' },
      { name: 'SQL',     icon: '🗄️' },
    ],
  },
];

const softSkills = [
  { name: 'Problem Solving',    emoji: '🧩' },
  { name: 'Critical Thinking',  emoji: '💡' },
  { name: 'Team Collaboration', emoji: '🤝' },
  { name: 'Communication',      emoji: '💬' },
  { name: 'Research',           emoji: '🔬' },
  { name: 'Adaptability',       emoji: '🔄' },
  { name: 'Time Management',    emoji: '⏱️' },
  { name: 'Leadership',         emoji: '🎯' },
];

const tools = ['Git', 'Linux', 'Docker', 'Jupyter', 'VS Code', 'Figma', 'Postman'];

export default function SkillsSection() {
  return (
    <section id="skills" className="section-padding">
      <div className="container mx-auto max-w-5xl">

        {/* Heading */}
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

          {/* ── Technical Skills ── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-7"
            >
              <span className="text-lg">🛠️</span>
              <h3 className="font-display text-lg text-foreground">Technical Skills</h3>
              <div className="flex-1 h-px bg-gradient-to-r from-primary/40 to-transparent ml-2" />
            </motion.div>

            <div className="space-y-6">
              {techCategories.map((cat, ci) => (
                <motion.div
                  key={cat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: ci * 0.1 }}
                >
                  {/* Category header */}
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full"
                      style={{ background: `${cat.color}20`, color: cat.color, border: `1px solid ${cat.color}40` }}
                    >
                      {cat.emoji} {cat.label}
                    </span>
                  </div>

                  {/* Skill badge grid */}
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, si) => (
                      <motion.span
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.85 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: ci * 0.1 + si * 0.06 }}
                        whileHover={{ scale: 1.08, y: -2 }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium
                                   glass-card cursor-default transition-all duration-200"
                        style={{ border: `1px solid ${cat.color}30` }}
                      >
                        <span className="text-base leading-none">{skill.icon}</span>
                        <span className="text-foreground">{skill.name}</span>
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── Soft Skills ── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-7"
            >
              <span className="text-lg">✨</span>
              <h3 className="font-display text-lg text-foreground">Soft Skills</h3>
              <div className="flex-1 h-px bg-gradient-to-r from-secondary/40 to-transparent ml-2" />
            </motion.div>

            <div className="grid grid-cols-2 gap-3">
              {softSkills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  whileHover={{ scale: 1.06, y: -3 }}
                  className="glass-card rounded-2xl p-4 flex flex-col items-center gap-2 text-center
                             cursor-default border border-transparent hover:border-primary/30
                             transition-all duration-300 group"
                >
                  <span className="text-2xl transition-transform duration-300 group-hover:scale-125" role="img" aria-label={skill.name}>
                    {skill.emoji}
                  </span>
                  <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors duration-300 leading-tight">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Tools tag cloud */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-8"
            >
              <p className="text-xs text-muted-foreground font-mono mb-3 uppercase tracking-widest">Tools</p>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool, i) => (
                  <motion.span
                    key={tool}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.55 + i * 0.05 }}
                    whileHover={{ scale: 1.08 }}
                    className="px-3 py-1 rounded-full text-xs font-mono text-primary border border-primary/25
                               bg-primary/5 hover:bg-primary/15 transition-all duration-200 cursor-default"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
