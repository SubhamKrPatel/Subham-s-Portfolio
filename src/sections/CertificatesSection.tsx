import { motion } from 'framer-motion';
import { ExternalLink, Download } from 'lucide-react';

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  previewImage: string;   // Thematic/imaginary image shown on the card
  certFile: string;       // Actual certificate file (downloadable)
}

const certificates: Certificate[] = [
  {
    title: 'Object Oriented Programming',
    issuer: 'LPU – iamneo Platform',
    date: 'Dec 2024',
    previewImage: '/cert-oop.png',
    certFile: '/cert-oop-actual.png',
  },
  {
    title: 'Introduction to Hardware and Operating Systems',
    issuer: 'IBM – Coursera',
    date: 'Sep 2024',
    previewImage: '/cert-hardware-os.png',
    certFile: '/cert-hardware-os-actual.png',
  },
  {
    title: 'The Bits and Bytes of Computer Networking',
    issuer: 'Google – Coursera',
    date: 'Sep 2024',
    previewImage: '/cert-networking.png',
    certFile: '/cert-networking-actual.png',
  },
  {
    title: 'Fundamentals of Network Communication',
    issuer: 'University of Colorado – Coursera',
    date: 'Sep 2024',
    previewImage: '/cert-network-comm.png',
    certFile: '/cert-network-comm-actual.png',
  },
  {
    title: 'BinaryBlitz Web Hackathon',
    issuer: 'Coding Ninjas – LPU',
    date: 'Mar 2024',
    previewImage: '/cert-hackathon.png',
    certFile: '/cert-hackathon-actual.png',
  },
];

function openCertificate(certFile: string, title: string) {
  const link = document.createElement('a');
  link.href = certFile;
  link.download = `${title.replace(/\s+/g, '_')}_Certificate.png`;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export default function CertificatesSection() {
  return (
    <section id="certificates" className="section-padding">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text inline-block mb-3">
            Certificates
          </h2>
          <div className="w-20 h-0.5 bg-primary mx-auto rounded-full" />
          <p className="text-muted-foreground mt-4 text-sm">
            Click on a certificate name or the View button to open & download it
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass-card rounded-2xl overflow-hidden group cursor-pointer flex flex-col"
              onClick={() => openCertificate(cert.certFile, cert.title)}
            >
              {/* Thematic Preview Image */}
              <div className="relative h-40 overflow-hidden bg-primary/5">
                <img
                  src={cert.previewImage}
                  alt={`${cert.title} preview`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = 'none';
                  }}
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                {/* Download icon overlay on hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-primary/90 rounded-full p-3 shadow-lg shadow-primary/40">
                    <Download size={20} className="text-primary-foreground" />
                  </div>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-5 flex flex-col flex-1">
                <div className="flex-1">
                  <h3
                    className="text-sm font-semibold text-foreground leading-snug hover:text-primary transition-colors cursor-pointer mb-1"
                    onClick={(e) => {
                      e.stopPropagation();
                      openCertificate(cert.certFile, cert.title);
                    }}
                  >
                    {cert.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">{cert.issuer}</p>
                </div>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/40">
                  <span className="text-xs text-muted-foreground font-mono">{cert.date}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openCertificate(cert.certFile, cert.title);
                    }}
                    className="text-xs text-primary flex items-center gap-1 hover:gap-2 transition-all font-medium px-2 py-1 rounded-md hover:bg-primary/10"
                  >
                    View <ExternalLink size={11} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
