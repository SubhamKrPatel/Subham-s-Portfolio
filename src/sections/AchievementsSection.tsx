import { motion } from 'framer-motion';
import { Trophy, Medal, Star, Zap } from 'lucide-react';

const achievements = [
  { icon: Trophy, title: 'Hackathon Winner', description: 'First place at National AI Hackathon 2023', color: 'text-yellow-400' },
  { icon: Medal, title: 'Research Publication', description: 'Published paper on NLP', color: 'text-primary' },
];

export default function AchievementsSection() {
  return (
    <section id="achievements" className="section-padding">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text inline-block mb-3">Achievements</h2>
          <div className="w-20 h-0.5 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ scale: 1.02 }}
              className="glass-card rounded-xl p-6 flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                <item.icon size={22} className={item.color} />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
