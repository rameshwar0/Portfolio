import React, { useState } from 'react';
import {
  ExternalLink,
  Gamepad2,
  Smartphone,
  Apple,
  Server,
  Glasses,
  Wrench,
  Layers,
} from 'lucide-react';
import { projectsData } from '../data/mock';
import ProjectModal from './ProjectModal';

const categories = ['All', 'Mobile Games', 'Multiplayer', 'AR / VR / MR', 'Tools & DevOps'];

const categoryIconMap = {
  Multiplayer: Server,
  'AR / VR / MR': Glasses,
  'Tools & DevOps': Wrench,
  'Mobile Games': Gamepad2,
};

const ProjectImage = ({ project }) => {
  const [imgIndex, setImgIndex] = useState(0);
  const images = project.images || [];
  const currentSrc = images[imgIndex];
  const FallbackIcon = categoryIconMap[project.category] || Gamepad2;

  return (
    <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#0b1324] to-[#0a0a0f]">
      {currentSrc ? (
        <img
          src={currentSrc}
          alt={project.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={() => setImgIndex((prev) => prev + 1)}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 grid-background">
          <div className="p-4 rounded-2xl bg-cyan-400/10 border border-cyan-400/25 text-cyan-400">
            <FallbackIcon size={36} />
          </div>
          {project.badge && (
            <span className="text-xs font-medium text-cyan-300/80 tracking-wide">
              {project.badge}
            </span>
          )}
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/75 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-3 right-3 px-3 py-1 bg-cyan-400/90 text-[#0a0a0f] text-xs font-bold rounded-full shadow">
        {project.category}
      </div>
    </div>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    filter === 'All' ? projectsData : projectsData.filter((p) => p.category === filter);

  const getCount = (cat) =>
    cat === 'All'
      ? projectsData.length
      : projectsData.filter((p) => p.category === cat).length;

  return (
    <section id="projects" className="py-20 relative bg-gradient-to-b from-cyan-500/5 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-4" />
          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
            Shipped cross-platform mobile titles, full-stack multiplayer backends, spatial XR apps, and CI/CD tooling.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-12">
          {categories.map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-[#0a0a0f] shadow-md shadow-cyan-500/20'
                    : 'bg-gray-900/60 text-gray-300 border border-cyan-500/25 hover:border-cyan-400/60 hover:text-cyan-300'
                }`}
              >
                {cat} <span className="opacity-75 text-xs ml-1">({getCount(cat)})</span>
              </button>
            );
          })}
        </div>

        {/* Project cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => {
            const visibleTech = project.techStack.slice(0, 4);
            const extraTechCount = project.techStack.length - visibleTech.length;

            return (
              <div
                key={project.id}
                className="group bg-gradient-to-br from-gray-900/80 to-gray-800/40 rounded-xl overflow-hidden border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300 card-hover flex flex-col"
              >
                <ProjectImage project={project} />

                {/* Body */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {visibleTech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-0.5 bg-cyan-400/10 text-cyan-300 text-xs rounded-md border border-cyan-500/25"
                      >
                        {tech}
                      </span>
                    ))}
                    {extraTechCount > 0 && (
                      <span className="px-2 py-0.5 bg-gray-800 text-gray-400 text-xs rounded-md border border-gray-700">
                        +{extraTechCount}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-2.5 mt-auto pt-3 border-t border-cyan-500/10">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="flex items-center justify-center gap-1.5 px-3 py-2 bg-gray-800/80 text-gray-200 rounded-lg hover:bg-cyan-400/15 hover:text-cyan-300 border border-gray-700 hover:border-cyan-500/40 transition-colors duration-200 text-xs sm:text-sm font-semibold cursor-pointer"
                    >
                      <Layers size={15} />
                      <span>Details</span>
                    </button>
                    {project.playStoreLink && (
                      <a
                        href={project.playStoreLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-cyan-400/10 text-cyan-300 rounded-lg hover:bg-cyan-400/20 transition-colors duration-200 text-xs sm:text-sm font-semibold"
                      >
                        <Smartphone size={15} />
                        <span>Play Store</span>
                      </a>
                    )}
                    {project.appStoreLink && (
                      <a
                        href={project.appStoreLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-blue-400/10 text-blue-300 rounded-lg hover:bg-blue-400/20 transition-colors duration-200 text-xs sm:text-sm font-semibold"
                      >
                        <Apple size={15} />
                        <span>App Store</span>
                      </a>
                    )}
                    {project.link && !project.playStoreLink && !project.appStoreLink && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-cyan-400/10 text-cyan-300 rounded-lg hover:bg-cyan-400/20 transition-colors duration-200 text-xs sm:text-sm font-semibold"
                      >
                        <ExternalLink size={15} />
                        <span>View</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};

export default Projects;
