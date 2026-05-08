import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Terminal, Cpu } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-secondary/20 rounded-full blur-[120px] animate-pulse-slow" />

      <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span>Available for new opportunities</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Building scalable <br />
            <span className="text-gradient">Digital Solutions</span>
          </h1>
          
          <p className="text-lg text-muted mb-8 max-w-lg leading-relaxed">
            I'm <span className="text-white font-medium">Shivam Kumar</span>, an experienced Java & Full-Stack Developer 
            specializing in high-performance applications with React, Spring Boot, and AI integration.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-primary text-white rounded-xl font-bold flex items-center space-x-2 shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors"
            >
              <span>View Projects</span>
              <ArrowRight size={18} />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-xl font-bold hover:bg-white/10 transition-colors"
            >
              Contact Me
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative hidden md:block"
        >
          <div className="relative z-10 glass rounded-3xl p-8 border border-white/10 shadow-2xl">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <div className="space-y-4 font-mono text-sm">
              <div className="flex space-x-2">
                <span className="text-secondary">const</span>
                <span className="text-white">developer</span>
                <span className="text-primary">=</span>
                <span className="text-white">{'{'}</span>
              </div>
              <div className="pl-6 space-y-2">
                <div><span className="text-muted">name:</span> <span className="text-secondary">'Shivam Kumar'</span>,</div>
                <div><span className="text-muted">role:</span> <span className="text-secondary">'Full Stack Developer'</span>,</div>
                <div><span className="text-muted">expertise:</span> [<span className="text-secondary">'Java'</span>, <span className="text-secondary">'React'</span>, <span className="text-secondary">'Spring Boot'</span>],</div>
                <div><span className="text-muted">passion:</span> <span className="text-secondary">'Building AI-powered Apps'</span>,</div>
              </div>
              <div><span className="text-white">{'}'}</span></div>
            </div>
          </div>
          
          {/* Floating icons */}
          <motion.div 
            animate={{ y: [0, -15, 0] }} 
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 p-4 glass rounded-2xl text-primary shadow-xl"
          >
            <Code size={32} />
          </motion.div>
          <motion.div 
            animate={{ y: [0, 15, 0] }} 
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-6 -left-6 p-4 glass rounded-2xl text-secondary shadow-xl"
          >
            <Terminal size={32} />
          </motion.div>
          <motion.div 
            animate={{ x: [0, 10, 0] }} 
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute top-1/2 -right-12 p-4 glass rounded-2xl text-white/50 shadow-xl"
          >
            <Cpu size={32} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
