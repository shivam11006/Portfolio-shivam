import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      type: 'work',
      title: 'Infosys Internship',
      company: 'Infosys',
      duration: '3-Months',
      description: 'Worked on Smart Legal Assistance Platform for Matching Clients with Suitable Legal Experts (Web Development).',
      icon: <Briefcase size={20} />
    },
    {
      type: 'edu',
      title: 'Bachelor of Technology in Computer Science',
      company: 'Dr. M.G.R Educational And Research Institute, Chennai',
      duration: 'Oct 2022 - Present',
      description: 'Ranked in the Top 10% of the class. CGPA: 7.9. Active participant in technical clubs and coding contests.',
      icon: <GraduationCap size={20} />
    },
    {
      type: 'edu',
      title: 'Intermediate & 10th',
      company: 'Gogal Singh High School (GSHS)',
      duration: '2018 - 2021',
      description: 'Completed 10th and 12th with 66% and 71% respectively.',
      icon: <GraduationCap size={20} />
    }
  ];

  return (
    <section id="experience" className="py-24">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Journey <span className="text-gradient">& Growth</span></h2>
          <p className="text-muted">My professional and academic milestones.</p>
        </div>

        <div className="relative space-y-12">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent hidden md:block" />

          {experiences.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative flex items-start md:space-x-12"
            >
              {/* Icon Circle */}
              <div className="hidden md:flex flex-shrink-0 w-16 h-16 rounded-2xl glass border border-white/10 items-center justify-center relative z-10">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.type === 'work' ? 'bg-primary/20 text-primary' : 'bg-secondary/20 text-secondary'}`}>
                  {item.icon}
                </div>
              </div>

              {/* Content Card */}
              <div className="flex-1 glass p-8 rounded-3xl border border-white/5 relative">
                <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    <p className="text-primary font-medium">{item.company}</p>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted bg-white/5 px-3 py-1 rounded-full">
                    <Calendar size={14} />
                    <span>{item.duration}</span>
                  </div>
                </div>
                <p className="text-muted leading-relaxed text-sm md:text-base">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
