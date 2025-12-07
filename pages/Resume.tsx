import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award, MapPin, Download } from 'lucide-react';
import { EXPERIENCE, SKILLS, RESUME_LINK } from '../data';

export const Resume: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-20 bg-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <header className="mb-16 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Resume & Experience</h1>
          <p className="text-slate-400 mb-8">My professional journey and educational background.</p>
          
          <a 
            href={RESUME_LINK} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-primary hover:bg-sky-600 text-white rounded-lg font-medium transition-colors shadow-lg shadow-primary/25"
          >
            <Download size={20} className="mr-2" /> Download Resume
          </a>
        </header>

        {/* Experience Timeline */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center">
            <Briefcase className="mr-3 text-primary" /> Work Experience
          </h2>
          <div className="space-y-12 border-l-2 border-slate-800 ml-3 pl-8 relative">
            {EXPERIENCE.map((exp, index) => (
              <motion.div 
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {/* Timeline Dot */}
                <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-dark bg-primary" />
                
                <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:border-slate-600 transition-colors">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                      <p className="text-primary font-medium">{exp.company}</p>
                    </div>
                    <span className="text-slate-400 text-sm mt-1 md:mt-0 flex items-center bg-slate-900 px-3 py-1 rounded">
                      <CalendarIcon className="mr-2 h-3 w-3" /> {exp.period}
                    </span>
                  </div>
                  
                  <ul className="space-y-2 mb-6">
                    {exp.description.map((desc, i) => (
                      <li key={i} className="text-slate-300 text-sm leading-relaxed flex items-start">
                        <span className="mr-2 mt-1.5 h-1.5 w-1.5 rounded-full bg-slate-500 shrink-0"></span>
                        {desc}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map(tech => (
                      <span key={tech} className="text-xs text-slate-400 bg-slate-900 border border-slate-700 px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Education & Education */}
        <section className="grid md:grid-cols-2 gap-12 mb-20">
           <div>
             <h2 className="text-2xl font-bold text-white mb-8 flex items-center">
               <GraduationCap className="mr-3 text-primary" /> Education
             </h2>
             <div className="space-y-6">
               <div className="bg-slate-800/30 p-6 rounded-xl border border-slate-700">
                  <h3 className="text-white font-bold">HEQ Professional Graduate Diploma</h3>
                  <p className="text-primary text-sm">British Computer Society</p>
                  <p className="text-slate-500 text-xs mt-1">10/2021 – 04/2026</p>
               </div>
               <div className="bg-slate-800/30 p-6 rounded-xl border border-slate-700">
                  <h3 className="text-white font-bold">BSc (Hons) Accountancy & Business Finance</h3>
                  <p className="text-primary text-sm">Wayamba University of Sri Lanka</p>
                  <p className="text-slate-500 text-xs mt-1">02/2019 – 12/2026</p>
               </div>
             </div>
           </div>

           <div>
             <h2 className="text-2xl font-bold text-white mb-8 flex items-center">
               <Award className="mr-3 text-primary" /> Certifications & Achievements
             </h2>
             <div className="space-y-6">
               <div className="bg-slate-800/30 p-6 rounded-xl border border-slate-700 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2 opacity-10"><Award size={64} /></div>
                  <h3 className="text-white font-bold">Certificate of Appreciation</h3>
                  <p className="text-slate-400 text-sm mt-2">Recognized for extraordinary contribution to the Automated Palletizing & AMR Integration System project at Atlas Axillia.</p>
                  <p className="text-slate-500 text-xs mt-2">Dec 2024</p>
               </div>
               <div className="bg-slate-800/30 p-6 rounded-xl border border-slate-700">
                  <h3 className="text-white font-bold">Introduction to Cybersecurity</h3>
                  <p className="text-slate-400 text-sm">Cisco Networking Academy</p>
                  <p className="text-slate-500 text-xs mt-1">02/2022</p>
               </div>
             </div>
           </div>
        </section>

        {/* Skills Full List */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-8">Detailed Technical Skills</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {SKILLS.map((cat, idx) => (
              <div key={idx} className="bg-slate-900 p-5 rounded-lg border border-slate-800">
                <h3 className="text-primary font-bold mb-3">{cat.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map(skill => (
                    <span key={skill} className="text-sm text-slate-300 bg-slate-800 px-2 py-1 rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

// Helper icon component
const CalendarIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
);