import React from 'react';
import { motion } from 'framer-motion';
import { User, Target, Zap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="max-w-4xl mx-auto"
      >
        <div className="flex items-center space-x-4 mb-12">
          <div className="h-px flex-1 bg-white/10" />
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <User className="text-primary" /> About Me
          </h2>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6 text-lg text-muted leading-relaxed">
            <p>
              I am an experienced <span className="text-white font-medium">Java developer</span> with a deep-seated passion 
              for crafting full-stack applications that are not just functional, but scalable and efficient.
            </p>
            <p>
              My journey involves a variety of experiences, from creating robust <span className="text-white font-medium">REST APIs</span> 
              to integrating <span className="text-white font-medium">Spring AI</span> into modern applications. I thrive in 
              agile environments and enjoy the challenge of troubleshooting complex debug problems.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="p-4 glass rounded-2xl">
                <Target className="text-primary mb-2" size={24} />
                <h4 className="font-bold text-white">Goal Oriented</h4>
                <p className="text-sm">Focused on delivering high-quality, scalable code.</p>
              </div>
              <div className="p-4 glass rounded-2xl">
                <Zap className="text-secondary mb-2" size={24} />
                <h4 className="font-bold text-white">Fast Learner</h4>
                <p className="text-sm">Quickly adapting to new technologies and AI trends.</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="glass p-6 rounded-3xl border border-primary/20">
              <h3 className="text-xl font-bold mb-4 text-gradient">Professional Skills</h3>
              <ul className="space-y-3">
                {['Problem Solving', 'Problem Solving with AI', 'Team Collaboration', 'Agile Methodology'].map((skill) => (
                  <li key={skill} className="flex items-center space-x-3 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
