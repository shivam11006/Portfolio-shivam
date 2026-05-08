import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Globe } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  const contactInfo = [
    { 
      icon: <Mail className="text-primary" />, 
      label: 'Email', 
      value: 'shivamkr8540@gmail.com',
      href: 'mailto:shivamkr8540@gmail.com'
    },
    { 
      icon: <Phone className="text-secondary" />, 
      label: 'Phone', 
      value: '+91 6207835693',
      href: 'tel:+916207835693'
    },
    { 
      icon: <MapPin className="text-emerald-400" />, 
      label: 'Location', 
      value: 'Bihar, India',
      href: '#'
    }
  ];

  return (
    <section id="contact" className="py-24">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-6">Let's <span className="text-gradient">Connect</span></h2>
            <p className="text-muted text-lg mb-10 leading-relaxed">
              I'm currently looking for new opportunities and collaborations. 
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-6">
              {contactInfo.map((info) => (
                <a 
                  key={info.label}
                  href={info.href}
                  className="flex items-center space-x-4 p-4 glass rounded-2xl border border-white/5 hover:border-primary/30 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-xs text-muted uppercase tracking-wider font-bold">{info.label}</p>
                    <p className="text-white font-medium">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="flex space-x-4 mt-10">
              <a href="https://github.com/shivam11006" target="_blank" rel="noreferrer" className="p-3 glass rounded-xl text-muted hover:text-white hover:border-primary/50 transition-all">
                <FaGithub size={24} />
              </a>
              <a href="https://linkedin.com/in/shivam-kumar-395ba7284" target="_blank" rel="noreferrer" className="p-3 glass rounded-xl text-muted hover:text-white hover:border-primary/50 transition-all">
                <FaLinkedin size={24} />
              </a>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-3xl border border-white/10"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted">Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted">Email</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted">Subject</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="Collaboration Idea" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted">Message</label>
                <textarea rows="4" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none" placeholder="Your message here..." />
              </div>
              <button className="w-full py-4 bg-primary text-white rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
                <span>Send Message</span>
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
