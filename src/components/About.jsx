import React from 'react';
import { Smartphone, Eye, Zap, GitBranch, Download } from 'lucide-react';
import { aboutData, personalInfo } from '../data/mock';

const highlightIcons = [Smartphone, Eye, Zap, GitBranch];

const stats = [
  { value: '3+', label: 'Years Experience' },
  { value: '6+', label: 'Store Releases' },
  { value: 'Unity & UE', label: 'Engines & XR' },
];

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Bio + Stats */}
          <div className="space-y-6">
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">{aboutData.summary}</p>

            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-1">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-3 sm:p-4 rounded-xl bg-gray-900/60 border border-cyan-500/20 text-center"
                >
                  <div className="text-xl sm:text-2xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex gap-4 flex-wrap pt-2">
              <a href="#contact" className="glow-button">
                Hire Me
              </a>
              <a
                href={personalInfo.cvUrl}
                download="Rameshwar_Ghanekar_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border-2 border-cyan-400/80 text-cyan-300 rounded-lg font-semibold hover:bg-cyan-400/10 transition-all duration-300 inline-flex items-center gap-2"
              >
                <Download size={20} />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Right: Highlight cards from mock.js */}
          <div className="space-y-4">
            {aboutData.highlights.map((text, index) => {
              const IconComponent = highlightIcons[index % highlightIcons.length];
              return (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 card-hover"
                >
                  <div className="p-2.5 rounded-lg bg-cyan-400/10 text-cyan-400 flex-shrink-0">
                    <IconComponent size={22} />
                  </div>
                  <p className="text-gray-300 flex-1 pt-0.5 leading-relaxed">{text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
