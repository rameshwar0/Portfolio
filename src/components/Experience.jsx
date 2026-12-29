import React from 'react';
import { Building2, MapPin, Calendar } from 'lucide-react';
import { experienceData } from '../data/mock';

const Experience = () => {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-500/70 to-transparent hidden md:block" />

          <div className="space-y-8">
            {experienceData.map((exp) => (
              <div key={exp.id} className="relative">
                {/* Timeline dot */}
                <div
                  className={`absolute left-[23px] w-5 h-5 rounded-full border-4 border-[#0a0a0f] hidden md:block ${
                    exp.isCurrent ? 'bg-cyan-400 shadow-[0_0_12px_#00fff5]' : 'bg-blue-400'
                  }`}
                  style={{ top: '1.65rem' }}
                />

                {/* Card */}
                <div className="md:ml-20 bg-gradient-to-br from-gray-900/60 to-gray-800/30 p-6 sm:p-7 rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 card-hover">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-1.5">{exp.role}</h3>
                      <div className="flex items-center gap-2 text-cyan-400 mb-2">
                        <Building2 size={16} />
                        <span className="font-semibold">{exp.company}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-gray-400 text-sm">
                        <span className="flex items-center gap-1.5">
                          <MapPin size={14} />
                          {exp.location}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Calendar size={14} />
                          {exp.duration}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border whitespace-nowrap self-start ${
                        exp.isCurrent
                          ? 'bg-cyan-400/15 text-cyan-300 border-cyan-400/40'
                          : 'bg-gray-800/80 text-gray-400 border-gray-700'
                      }`}
                    >
                      {exp.isCurrent && (
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                      )}
                      {exp.isCurrent ? 'Current' : 'Past'}
                    </span>
                  </div>

                  <ul className="space-y-2.5">
                    {exp.responsibilities.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-gray-300 text-sm leading-relaxed">
                        <span className="text-cyan-400 mt-0.5 flex-shrink-0">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
