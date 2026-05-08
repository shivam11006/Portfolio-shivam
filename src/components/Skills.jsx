import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileCode, 
  Database, 
  Layout, 
  Server, 
  GitBranch, 
  Smartphone,
  Layers
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: <Layout className="text-primary" />,
      skills: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript (ES6+)']
    },
    {
      title: 'Backend',
      icon: <Server className="text-secondary" />,
      skills: ['Java', 'Spring Boot', 'Spring AI', 'REST APIs']
    },
    {
      title: 'Database',
      icon: <Database className="text-emerald-400" />,
      skills: ['MySQL', 'PostgreSQL', 'Firebase']
    },
    {
      title: 'Mobile & Tools',
      icon: <Layers className="text-orange-400" />,
      skills: ['Android Development', 'Git', 'Vite', 'Agile']
    }
  ];

  return (
    <section id="skills" className="py-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Technical <span className="text-gradient">Arsenal</span></h2>
          <p className="text-muted">Tools and technologies I use to bring ideas to life.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-3xl border border-white/5 hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-muted hover:text-white hover:border-primary/50 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
