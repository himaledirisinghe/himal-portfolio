import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO, PROJECTS, SKILLS, PROFILE_IMAGE } from '../data';
import { ProjectCard } from '../components/ProjectCard';

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 -left-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-0 -right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl opacity-30 animate-pulse delay-1000" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                  <span className="animate-pulse mr-2 h-2 w-2 rounded-full bg-primary"></span>
                  Available for new opportunities
                </div>
                <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
                  Bridging <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
                    Software
                  </span> &
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-primary">
                    {' '}Reality
                  </span>
                </h1>
                <p className="text-xl text-slate-400 max-w-lg mt-6">
                  {CONTACT_INFO.role} specializing in IoT pipelines, Industrial Automation, and Full-Stack Applications.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="flex flex-wrap gap-4"
              >
                <Link to="/portfolio" className="px-8 py-3 bg-primary hover:bg-sky-600 text-white rounded-lg font-medium transition-colors flex items-center shadow-lg shadow-primary/25">
                  View Portfolio <ArrowRight size={20} className="ml-2" />
                </Link>
                <Link to="/contact" className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-medium transition-colors border border-slate-700">
                  Contact Me
                </Link>
              </motion.div>
            </div>

            <div className="lg:w-1/2 flex justify-center lg:justify-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-primary to-purple-500 rounded-full blur-2xl opacity-20" />
                <img
                  src={PROFILE_IMAGE}
                  alt="Himal Edirisinghe"
                  className="w-72 h-72 lg:w-96 lg:h-96 object-cover rounded-2xl border-2 border-slate-700 shadow-2xl relative z-10"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Ticker */}
      <div className="bg-slate-900/50 py-10 border-y border-slate-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-slate-500 text-sm mb-6 uppercase tracking-wider">Powered by modern technologies</p>
          <div className="flex justify-center flex-wrap gap-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            {['JavaScript', 'React', 'Node.js', 'Python', 'IIoT', 'Industrial Automation', 'Arduino'].map(tech => (
              <span key={tech} className="text-2xl font-bold text-slate-300">{tech}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Projects Preview */}
      <section className="py-24 bg-darker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">Featured Work</h2>
              <p className="text-slate-400 max-w-xl">
                A selection of projects demonstrating full-stack engineering and industrial automation capabilities.
              </p>
            </div>
            <Link to="/portfolio" className="hidden md:flex items-center text-primary hover:text-white transition-colors">
              View all projects <ChevronRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.slice(0, 3).map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link to="/portfolio" className="inline-flex items-center text-primary hover:text-white transition-colors">
              View all projects <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* About / Skills Snippet */}
      <section className="py-24 bg-dark relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Technical Expertise</h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                My background combines rigorous academic learning with hands-on industrial experience.
                From connecting factory PLCs to cloud dashboards, to building predictive AI models for sales,
                I thrive in complex environments requiring both hardware and software knowledge.
              </p>

              <div className="space-y-6">
                {SKILLS.slice(0, 3).map((cat) => (
                  <div key={cat.name}>
                    <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary" /> {cat.name}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map(skill => (
                        <span key={skill} className="px-3 py-1 bg-slate-800 border border-slate-700 rounded text-sm text-slate-300">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Link to="/resume" className="inline-flex items-center px-6 py-3 border border-slate-600 rounded-lg hover:bg-slate-800 transition-colors text-white">
                  <Download size={18} className="mr-2" /> View Full Resume
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-500/20 blur-3xl rounded-full" />
              <div className="grid grid-cols-2 gap-4 relative z-10">
                <div className="space-y-4 translate-y-8">
                  <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                    <h3 className="text-3xl font-bold text-white mb-1">10+</h3>
                    <p className="text-slate-400 text-sm">Industrial Projects</p>
                  </div>
                  <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                    <h3 className="text-3xl font-bold text-white mb-1">2+</h3>
                    <p className="text-slate-400 text-sm">Years Experience</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                    <h3 className="text-3xl font-bold text-white mb-1">100%</h3>
                    <p className="text-slate-400 text-sm">Commitment</p>
                  </div>
                  <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                    <h3 className="text-3xl font-bold text-white mb-1">5+</h3>
                    <p className="text-slate-400 text-sm">Core Languages</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};