import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Tag, Layers, CheckCircle, ExternalLink, PlayCircle } from 'lucide-react';
import { PROJECTS } from '../data';

export const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = PROJECTS.find(p => p.id === id);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center text-white">
        <h2 className="text-3xl font-bold mb-4">Project Not Found</h2>
        <Link to="/portfolio" className="text-primary hover:underline">Back to Portfolio</Link>
      </div>
    );
  }

  // Helper to detect if a URL is a YouTube video
  const getYoutubeEmbedUrl = (url: string): string | null => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
  };

  const isVideo = (url: string) => url.includes('youtube.com') || url.includes('youtu.be');

  // Use the first image that is NOT a video as the hero, or fallback to the first item
  const heroImage = project.images.find(img => !isVideo(img)) || project.images[0];

  return (
    <div className="min-h-screen bg-darker pb-20">
      {/* Hero Banner with Image */}
      <div className="relative h-[50vh] w-full bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-darker/60 to-darker z-10" />
        
        {isVideo(heroImage) ? (
          <div className="w-full h-full flex items-center justify-center text-slate-600">
             <PlayCircle size={64} />
          </div>
        ) : (
          <img 
            src={heroImage} 
            alt={project.title} 
            className="w-full h-full object-cover opacity-60"
          />
        )}

        <div className="absolute bottom-0 left-0 w-full z-20 p-8 md:p-16 max-w-7xl mx-auto">
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center text-slate-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" /> Back to projects
          </button>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="px-3 py-1 bg-primary/20 text-primary border border-primary/30 rounded-full text-sm font-bold mb-4 inline-block">
              {project.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              {project.title}
            </h1>
            {project.timeline && (
              <div className="flex items-center text-slate-400">
                <Calendar size={18} className="mr-2" />
                <span>{project.timeline}</span>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4 border-b border-slate-800 pb-2">Overview</h2>
              <p className="text-slate-300 leading-relaxed text-lg whitespace-pre-line">
                {project.fullDescription}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-6 border-b border-slate-800 pb-2">Key Features</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {project.features?.map((feature, i) => (
                  <div key={i} className="flex items-start bg-slate-800/50 p-4 rounded-lg">
                    <CheckCircle className="text-primary mt-1 mr-3 shrink-0" size={20} />
                    <span className="text-slate-300">{feature}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-6 border-b border-slate-800 pb-2">Project Gallery & Demos</h2>
              <div className="grid gap-8">
                {project.images.map((url, i) => {
                  const embedUrl = getYoutubeEmbedUrl(url);
                  
                  if (embedUrl) {
                    return (
                      <div key={i} className="relative pt-[56.25%] rounded-xl overflow-hidden border border-slate-700 bg-black shadow-lg">
                        <iframe
                          src={embedUrl}
                          title={`Project Video ${i+1}`}
                          className="absolute inset-0 w-full h-full"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                      </div>
                    );
                  }

                  return (
                    <div key={i} className="group relative overflow-hidden rounded-xl border border-slate-700 bg-slate-800 shadow-lg">
                       <img 
                         src={url} 
                         alt={`${project.title} screenshot ${i+1}`} 
                         className="w-full h-auto" 
                       />
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 sticky top-24">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <Layers size={20} className="mr-2 text-primary" /> Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span 
                    key={tech} 
                    className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 text-sm rounded transition-colors cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-700">
                 <h4 className="text-sm uppercase text-slate-500 font-bold tracking-wider mb-4">Tags</h4>
                 <div className="space-y-2">
                    {project.tags.map(tag => (
                      <div key={tag} className="flex items-center text-slate-400">
                        <Tag size={14} className="mr-2" /> {tag}
                      </div>
                    ))}
                 </div>
              </div>

              {(project.link || project.github) && (
                <div className="mt-8 pt-6 border-t border-slate-700 space-y-3">
                  {project.link && (
                    <a href={`https://${project.link}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full py-2 bg-primary hover:bg-sky-600 text-white rounded-lg transition-colors font-medium">
                      Live Demo <ExternalLink size={16} className="ml-2" />
                    </a>
                  )}
                  {project.github && (
                    <a href={`https://${project.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors font-medium">
                      View Code <ExternalLink size={16} className="ml-2" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};