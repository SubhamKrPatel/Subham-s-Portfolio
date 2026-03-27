import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ChevronDown, ChevronUp, X, Wrench, Info } from 'lucide-react';

type Project = {
  title: string;
  description: string;
  details: string;
  tools: { name: string; icon: string }[];
  tags: string[];
  github: string;
  demo: string;
  image: string;
};

const projects: Project[] = [
  {
    title: 'YouTube Clone',
    description: 'A fully responsive YouTube-inspired video streaming platform with real-time search and modern dark UI.',
    details:
      'This project replicates the core YouTube experience — a video card feed fetched from the YouTube Data API v3, a fully functional real-time search bar, and a responsive left sidebar with sections like Home, Shorts, Trending, and Music. The dark-themed UI is built entirely with React and styled with CSS, delivering a polished and familiar user experience across all screen sizes.',
    tools: [
      { name: 'React', icon: '⚛️' },
      { name: 'JavaScript', icon: '🟨' },
      { name: 'CSS', icon: '🎨' },
      { name: 'YouTube Data API v3', icon: '📡' },
      { name: 'Vercel', icon: '▲' },
    ],
    tags: ['React', 'JavaScript', 'CSS', 'YouTube API'],
    github: 'https://github.com/SubhamKrPatel/YouTube_Clone',
    demo: 'https://youtubeclone-xi-one.vercel.app/',
    image: '/youtube-clone.png',
  },
  {
    title: 'Real-Time Chat App',
    description: 'A real-time peer-to-peer chat application with WebSocket support and instant messaging.',
    details:
      'A lightweight peer-to-peer chat application powered by Socket.io and Node.js. Users join with unique Sender and Receiver IDs, enabling direct real-time communication without any backend database. Messages are delivered instantly via WebSocket connections. The interface follows a card-based dark-themed design that keeps things clean and distraction-free.',
    tools: [
      { name: 'Node.js', icon: '🟢' },
      { name: 'Socket.io', icon: '🔌' },
      { name: 'Express', icon: '🚂' },
      { name: 'JavaScript', icon: '🟨' },
      { name: 'Render', icon: '☁️' },
    ],
    tags: ['Node.js', 'Socket.io', 'Express', 'JavaScript'],
    github: 'https://github.com/SubhamKrPatel/ChatApp',
    demo: 'https://chatapp-txpl.onrender.com/',
    image: '/chat-app.png',
  },
  {
    title: 'E-Commerce Store',
    description: 'A sleek e-commerce storefront with live search, product listings, and a responsive dark-themed UI.',
    details:
      'A fully functional e-commerce frontend that fetches real product data from the FakeStore REST API. Features include a responsive product grid with images and prices, a live search bar that filters results in real time, and a clean dark-themed layout. The project focuses on seamless API integration and a polished user interface using React.',
    tools: [
      { name: 'React', icon: '⚛️' },
      { name: 'JavaScript', icon: '🟨' },
      { name: 'REST API', icon: '📡' },
      { name: 'CSS', icon: '🎨' },
      { name: 'Vercel', icon: '▲' },
    ],
    tags: ['React', 'JavaScript', 'REST API', 'CSS'],
    github: 'https://github.com/SubhamKrPatel/E-commerce-Store',
    demo: 'https://e-commerce-store-inky-rho.vercel.app/',
    image: '/ecommerce-store.png',
  },
  {
    title: 'Jan Vaani – Public Complaints Management',
    description: 'A civic-tech platform for citizens to file, track, and manage public complaints with real-time status updates.',
    details:
      'Jan Vaani is a civic technology platform designed to bridge the gap between citizens and local governance. Citizens can file complaints across categories like roads, electricity, water supply, and sanitation. An admin panel allows authorities to update complaint statuses in real time. The platform features a live dashboard with complaint analytics and resolution tracking — making civic engagement transparent and efficient.',
    tools: [
      { name: 'React', icon: '⚛️' },
      { name: 'Node.js', icon: '🟢' },
      { name: 'MongoDB', icon: '🍃' },
      { name: 'Express', icon: '🚂' },
      { name: 'Vercel', icon: '▲' },
    ],
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    github: '',
    demo: 'https://jan-vaani-public-complaints-managem.vercel.app/',
    image: '/jan-vaani.png',
  },
  {
    title: 'Futuristic Portfolio Website',
    description: 'A highly interactive personal portfolio with animated particle backgrounds and glassmorphism UI.',
    details:
      'A modern personal portfolio showcasing projects, skills, certificates, and achievements. Built with React + Vite for fast performance, styled using Tailwind CSS, and animated with Framer Motion for smooth transitions and micro-interactions. Features an animated particle field as the hero background, glassmorphism card design, a responsive navbar, and multiple detailed sections — all with a futuristic AI/ML aesthetic.',
    tools: [
      { name: 'React', icon: '⚛️' },
      { name: 'Vite', icon: '⚡' },
      { name: 'TypeScript', icon: '🔷' },
      { name: 'Framer Motion', icon: '🎞️' },
      { name: 'Tailwind CSS', icon: '🎨' },
      { name: 'Render', icon: '☁️' },
    ],
    tags: ['React', 'Vite', 'Framer Motion', 'TypeScript'],
    github: 'https://github.com/SubhamKrPatel/Subham-s-Portfolio',
    demo: 'https://subham-s-portfolio.onrender.com/',
    image: '/portfolio.png',
  },
];

const INITIAL_COUNT = 4;

/* ── Modal ── */
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}
      >
        <motion.div
          key="modal"
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 30 }}
          transition={{ type: 'spring', damping: 22, stiffness: 280 }}
          onClick={(e) => e.stopPropagation()}
          className="glass-card rounded-2xl overflow-hidden w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          style={{ border: '1px solid hsla(190,100%,50%,0.25)' }}
        >
          {/* Hero image */}
          <div className="h-52 relative overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-muted/80 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-muted transition-colors"
            >
              <X size={15} />
            </button>

            {/* Title overlay */}
            <div className="absolute bottom-4 left-6">
              <h3 className="font-display text-xl text-foreground">{project.title}</h3>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* About */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Info size={15} className="text-primary" />
                <h4 className="text-sm font-semibold text-primary uppercase tracking-wider font-mono">About</h4>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{project.details}</p>
            </div>

            {/* Tools used */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Wrench size={15} className="text-secondary" />
                <h4 className="text-sm font-semibold text-secondary uppercase tracking-wider font-mono">Tools & Technologies</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool.name}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm glass-card"
                    style={{ border: '1px solid hsla(260,80%,60%,0.25)' }}
                  >
                    <span className="text-base leading-none">{tool.icon}</span>
                    <span className="text-foreground">{tool.name}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded-md bg-muted text-xs text-muted-foreground font-mono">
                  {tag}
                </span>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 pt-1">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-muted text-foreground text-sm flex items-center justify-center gap-2 hover:bg-muted/80 transition-colors"
                >
                  <Github size={14} /> View Code
                </a>
              )}
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-4 py-2.5 rounded-xl bg-primary/15 text-primary text-sm flex items-center justify-center gap-2 hover:bg-primary/25 transition-colors"
                style={{ border: '1px solid hsla(190,100%,50%,0.25)' }}
              >
                <ExternalLink size={14} /> Live Demo
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ── Main Section ── */
export default function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);

  const visibleProjects = showAll ? projects : projects.slice(0, INITIAL_COUNT);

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
          <AnimatePresence>
            {visibleProjects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -5 }}
                className="glass-card rounded-2xl overflow-hidden group flex flex-col"
              >
                {/* Image */}
                <div className="h-44 bg-gradient-to-br from-primary/10 to-secondary/10 relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/70 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-lg text-foreground mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-2">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-md bg-muted text-xs text-muted-foreground font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-2 mt-auto flex-wrap">
                    {/* View Details */}
                    <button
                      onClick={() => setSelected(project)}
                      className="px-4 py-2 rounded-lg text-sm flex items-center gap-2 font-medium transition-all duration-200
                                 bg-gradient-to-r from-primary/20 to-secondary/20 text-foreground
                                 hover:from-primary/35 hover:to-secondary/35 border border-primary/20 hover:border-primary/40"
                    >
                      <Info size={13} /> View Details
                    </button>

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-lg bg-muted text-foreground text-sm flex items-center gap-2 hover:bg-muted/80 transition-colors"
                      >
                        <Github size={14} /> Code
                      </a>
                    )}
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm flex items-center gap-2 hover:bg-primary/20 transition-colors"
                    >
                      <ExternalLink size={14} /> Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* View All / Show Less */}
        {projects.length > INITIAL_COUNT && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mt-10"
          >
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-primary/30 text-primary text-sm font-medium hover:bg-primary/10 transition-all duration-300 group"
            >
              {showAll ? (
                <>Show Less <ChevronUp size={16} className="group-hover:-translate-y-0.5 transition-transform" /></>
              ) : (
                <>View All Projects ({projects.length}) <ChevronDown size={16} className="group-hover:translate-y-0.5 transition-transform" /></>
              )}
            </button>
          </motion.div>
        )}
      </div>

      {/* Modal */}
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
