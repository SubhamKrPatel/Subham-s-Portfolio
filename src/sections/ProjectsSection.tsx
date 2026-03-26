import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'YouTube Clone',
    description: 'A fully responsive YouTube-inspired video streaming platform featuring a modern dark UI, video card feed, real-time search, and a left sidebar with navigation links for Home, Shorts, Trending, Music, and more.',
    tags: ['React', 'JavaScript', 'CSS', 'YouTube API'],
    github: 'https://github.com/SubhamKrPatel/YouTube_Clone',
    demo: 'https://youtubeclone-xi-one.vercel.app/',
    image: '/youtube-clone.png',
  },
  {
    title: 'Real-Time Chat App',
    description: 'A real-time peer-to-peer chat application with WebSocket support. Users connect via Sender and Receiver IDs and exchange messages instantly in a clean card-based dark-themed interface.',
    tags: ['Node.js', 'Socket.io', 'Express', 'JavaScript'],
    github: 'https://github.com/SubhamKrPatel/ChatApp',
    demo: 'https://chatapp-txpl.onrender.com/',
    image: '/chat-app.png',
  },
  {
    title: 'E-Commerce Store',
    description: 'A sleek e-commerce storefront with a dark-themed UI, product listing with images and pricing, a live search bar, and a responsive layout — fetching real product data from an external API.',
    tags: ['React', 'JavaScript', 'REST API', 'CSS'],
    github: 'https://github.com/SubhamKrPatel/E-commerce-Store',
    demo: 'https://e-commerce-store-inky-rho.vercel.app/',
    image: '/ecommerce-store.png',
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="section-padding">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text inline-block mb-3">Projects</h2>
          <div className="w-20 h-0.5 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-2xl overflow-hidden group"
            >
              <div className="h-44 bg-gradient-to-br from-primary/10 to-secondary/10 relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/70 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg text-foreground mb-2">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-md bg-muted text-xs text-muted-foreground font-mono">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg bg-muted text-foreground text-sm flex items-center gap-2 hover:bg-muted/80 transition-colors">
                    <Github size={14} /> Code
                  </a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm flex items-center gap-2 hover:bg-primary/20 transition-colors">
                    <ExternalLink size={14} /> Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
