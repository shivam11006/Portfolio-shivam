import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Folder } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: "Smart Legal Assistance Platform",
      description: "An online program matching people with appropriate lawyers, providing assistance to low-income users through various non-profit organizations.",
      tech: ["React", "Vite", "Java Spring Boot", "PostgreSQL"],
      github: "https://github.com/shivam11006/project",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800",
      featured: true
    },
    {
      title: "One-to-One Chatting Mobile App",
      description: "Real-time messaging application supporting text and image messaging with user presence (online/offline) and notification systems.",
      tech: ["Android", "Firebase", "Java", "Authentication"],
      github: "https://github.com/shivam11006/Chat_Mobile_App",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
      featured: false
    }
  ];

  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-bold mb-4">Featured <span className="text-gradient">Projects</span></h2>
            <p className="text-muted">Selection of my recent development work.</p>
          </div>
          <a
            href="https://github.com/shivam11006"
            target="_blank"
            rel="noreferrer"
            className="hidden md:flex items-center space-x-2 text-primary hover:underline font-medium"
          >
            <span>View GitHub Profile</span>
            <ExternalLink size={18} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group relative glass rounded-3xl overflow-hidden border border-white/5 hover:border-primary/20 transition-all duration-500"
            >
              {/* Image Container */}
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 rounded-full bg-primary/20 border border-primary/30 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider">
                    {project.featured ? 'Featured Project' : 'Mobile App'}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 relative z-20">
                <div className="flex justify-between items-start mb-4">
                  <Folder className="text-primary" size={32} />
                  <div className="flex space-x-4">
                    <a href={project.github} target="_blank" rel="noreferrer" className="text-muted hover:text-white transition-colors">
                      <FaGithub size={20} />
                    </a>
                    <a href="#" className="text-muted hover:text-white transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-muted text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="text-[11px] font-mono text-secondary px-2 py-1 rounded bg-secondary/5 border border-secondary/10">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
