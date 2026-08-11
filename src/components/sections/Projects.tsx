import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Types for media items
interface MediaItem {
  type: 'video' | 'image';
  url: string; // Embed link (YouTube/Vimeo) or direct image URL
  title?: string;
  isDirectVideo?: boolean; // Set true for direct .mp4 files
}

interface Project {
  id: string;
  client: string;
  type: string;
  year: string;
  description?: string;
  media: MediaItem[];
}

const projects: Project[] = [
  {
    id: 'hyperscalers',
    client: 'Hyperscalers',
    type: 'Rebrand & Strategy',
    year: '2025',
    description: 'Brand transformation, flyer campaigns, and digital direction.',
    media: [
      { type: 'image', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200', title: 'Brand Poster & Flyer' },
      { type: 'image', url: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&q=80&w=1200', title: 'Visual Identity Guide' }
    ]
  },
  {
    id: 'film-trybe',
    client: 'Film Trybe',
    type: 'Design Direction',
    year: '2025',
    description: 'Cinematic promotional reels and creative artwork design.',
    media: [
      { type: 'video', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ', title: 'Showreel / Campaign Video' },
      { type: 'image', url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1200', title: 'Key Art Flyer' }
    ]
  },
  {
    id: 'cifi',
    client: 'Cifi',
    type: 'Content Creation',
    year: '2022',
    description: 'Social content creation and promotional motion graphics.',
    media: [
      { type: 'image', url: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=1200', title: 'Social Campaign Graphics' }
    ]
  },
  {
    id: 'sda-church',
    client: 'Seventh-Day Adventist Church',
    type: 'Design Materials',
    year: '2022',
    description: 'Event flyers, print materials, and media design.',
    media: [
      { type: 'image', url: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&q=80&w=1200', title: 'Event Banner & Flyer' }
    ]
  },
  {
    id: 'total-energies',
    client: 'Total Energies',
    type: 'Content Creation',
    year: '2025',
    description: 'Corporate media coverage and digital design collateral.',
    media: [
      { type: 'image', url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200', title: 'Corporate Report Graphics' }
    ]
  }
];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Close modal on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section className="py-32 px-6 md:px-12 bg-nudge-black relative">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          className="flex items-baseline justify-between mb-16 border-b border-nudge-gray/30 pb-4" 
          initial={{ opacity: 0 }} 
          whileInView={{ opacity: 1 }} 
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-serif">Selected Projects</h2>
          <span className="text-nudge-muted text-sm">2021 — 2025</span>
        </motion.div>

        {/* Project List */}
        <div className="space-y-0">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id || index} 
              onClick={() => setSelectedProject(project)}
              className="group flex flex-col md:flex-row md:items-center justify-between py-8 border-b border-nudge-gray/20 cursor-pointer" 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true, margin: '-5%' }} 
              transition={{ delay: index * 0.1, duration: 0.5 }} 
              whileHover={{ x: 10 }}
            >
              <div className="flex items-center gap-4">
                <h3 className="text-2xl md:text-4xl font-serif text-nudge-muted group-hover:text-white transition-colors duration-300">
                  {project.client}
                </h3>
                
              </div>

              <div className="flex items-center gap-8 mt-2 md:mt-0">
                <span className="text-sm text-nudge-muted/60 uppercase tracking-wider group-hover:text-nudge-accent transition-colors duration-300">
                  {project.type}
                </span>
                <span className="text-sm text-nudge-muted/40 font-mono hidden md:block">
                  {project.year}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <motion.button 
            className="text-sm uppercase tracking-[0.2em] text-nudge-muted hover:text-white transition-colors border-b border-transparent hover:border-white pb-1" 
            whileHover={{ scale: 1.05 }} 
            whileTap={{ scale: 0.95 }}
          >
            View Full Archive
          </motion.button>
        </div>
      </div>

      {/* LIGHTBOX MODAL OVERLAY */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 bg-black/90 backdrop-blur-md overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-5xl bg-nudge-black border border-nudge-gray/30 rounded-lg p-6 md:p-10 my-auto shadow-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()} // Prevent click-through close
            >
              {/* Header & Close Button */}
              <div className="flex justify-between items-start mb-8 pb-4 border-b border-nudge-gray/20">
                <div>
                  <span className="text-xs uppercase tracking-widest text-nudge-accent font-mono">
                    {selectedProject.type} — {selectedProject.year}
                  </span>
                  <h3 className="text-3xl md:text-5xl font-serif text-white mt-1">
                    {selectedProject.client}
                  </h3>
                  {selectedProject.description && (
                    <p className="text-nudge-muted text-sm mt-2 max-w-lg">
                      {selectedProject.description}
                    </p>
                  )}
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-nudge-muted hover:text-white text-2xl p-2 transition-colors border border-nudge-gray/30 rounded-full w-10 h-10 flex items-center justify-center"
                  aria-label="Close modal"
                >
                  ✕
                </button>
              </div>

              {/* Media Gallery Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {selectedProject.media.map((item, idx) => (
                  <div 
                    key={idx} 
                    className={`group relative overflow-hidden rounded-md border border-nudge-gray/20 bg-nudge-black/50 ${
                      item.type === 'video' ? 'col-span-1 md:col-span-2' : ''
                    }`}
                  >
                    {item.type === 'video' ? (
                      <div className="aspect-video w-full">
                        {item.isDirectVideo ? (
                          <video 
                            src={item.url} 
                            controls 
                            className="w-full h-full object-cover" 
                          />
                        ) : (
                          <iframe
                            src={item.url}
                            title={item.title || "Project Video"}
                            className="w-full h-full border-0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        )}
                      </div>
                    ) : (
                      <div className="relative aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={item.url}
                          alt={item.title || selectedProject.client}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}

                    {item.title && (
                      <div className="p-3 bg-nudge-black/80 text-xs text-nudge-muted font-mono border-t border-nudge-gray/20">
                        {item.title}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}