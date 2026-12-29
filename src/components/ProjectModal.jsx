import React, { useEffect } from 'react';
import { X, CheckCircle2, Smartphone, Apple, ExternalLink } from 'lucide-react';

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0f131d] border border-cyan-500/35 rounded-2xl shadow-2xl shadow-cyan-500/15 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 p-2 rounded-lg text-gray-400 hover:text-cyan-300 hover:bg-cyan-400/10 transition-colors cursor-pointer"
        >
          <X size={22} />
        </button>

        <div className="pr-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold mb-3">
            <span>{project.category}</span>
            {project.badge && (
              <>
                <span className="text-cyan-500/60">•</span>
                <span className="text-gray-300">{project.badge}</span>
              </>
            )}
          </div>
          <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-bold text-white mb-3">
            {project.name}
          </h3>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
            {project.description}
          </p>
        </div>

        {project.features && project.features.length > 0 && (
          <div className="mb-6">
            <h4 className="text-sm uppercase tracking-wider font-bold text-cyan-400 mb-3">
              Key Technical Highlights
            </h4>
            <ul className="space-y-2.5">
              {project.features.map((feat, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-gray-300 leading-relaxed">
                  <CheckCircle2 size={16} className="text-cyan-400 mt-0.5 flex-shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mb-6">
          <h4 className="text-sm uppercase tracking-wider font-bold text-cyan-400 mb-3">
            Tech Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-cyan-400/10 text-cyan-300 text-xs font-medium rounded-full border border-cyan-500/30"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {(project.playStoreLink || project.appStoreLink || project.link) && (
          <div className="flex flex-wrap gap-3 pt-4 border-t border-cyan-500/15">
            {project.playStoreLink && (
              <a
                href={project.playStoreLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-4 py-2.5 bg-cyan-400/15 text-cyan-300 rounded-lg hover:bg-cyan-400/25 transition-colors text-sm font-semibold border border-cyan-400/30"
              >
                <Smartphone size={16} />
                <span>Google Play</span>
              </a>
            )}
            {project.appStoreLink && (
              <a
                href={project.appStoreLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-400/15 text-blue-300 rounded-lg hover:bg-blue-400/25 transition-colors text-sm font-semibold border border-blue-400/30"
              >
                <Apple size={16} />
                <span>App Store</span>
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-4 py-2.5 bg-cyan-400/15 text-cyan-300 rounded-lg hover:bg-cyan-400/25 transition-colors text-sm font-semibold border border-cyan-400/30"
              >
                <ExternalLink size={16} />
                <span>Open Link</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectModal;
