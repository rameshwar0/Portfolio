import React from 'react';
import { Gamepad2, Mail, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/mock';
import { LinkedinIcon, GithubIcon } from './SocialIcons';

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center relative overflow-hidden pt-24 pb-20"
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-background opacity-30" />

      {/* Animated blobs */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 my-auto">
        <div className="text-center space-y-6">
          {/* Role pill */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 text-cyan-300 text-xs sm:text-sm font-medium tracking-wide">
              <Gamepad2 size={18} className="text-cyan-400" />
              <span>3+ Years • Unity, XR &amp; Multiplayer Systems</span>
            </div>
          </div>

          {/* Name */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
            <span className="gradient-text">{personalInfo.name}</span>
          </h1>

          {/* Title */}
          <h2 className="text-xl sm:text-2xl lg:text-3xl text-gray-200 font-medium">
            {personalInfo.title}
          </h2>

          {/* Tagline */}
          <p className="text-base sm:text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
            {personalInfo.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <a href="#projects" className="glow-button text-base sm:text-lg w-full sm:w-auto">
              <span>Explore Projects</span>
              <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto px-7 py-3 border-2 border-cyan-400/80 text-cyan-300 rounded-lg font-semibold hover:bg-cyan-400/10 transition-all duration-300 text-base sm:text-lg text-center"
            >
              Get In Touch
            </a>
          </div>

          {/* Social links */}
          <div className="flex justify-center gap-5 pt-2">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-cyan-400/40 text-cyan-400 hover:bg-cyan-400/10 hover:border-cyan-400 hover:scale-110 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={21} />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-cyan-400/40 text-cyan-400 hover:bg-cyan-400/10 hover:border-cyan-400 hover:scale-110 transition-all duration-300"
              aria-label="GitHub"
            >
              <GithubIcon size={21} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-3 rounded-full border border-cyan-400/40 text-cyan-400 hover:bg-cyan-400/10 hover:border-cyan-400 hover:scale-110 transition-all duration-300"
              aria-label="Email"
            >
              <Mail size={21} />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="hidden sm:flex flex-col items-center gap-2 mt-10 mx-auto text-gray-500 hover:text-cyan-400 transition-colors relative z-10"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Scroll</span>
        <div className="w-[22px] h-[35px] border-2 border-cyan-400/30 rounded-full flex justify-center p-1.5">
          <div className="w-1 h-1.5 bg-cyan-400 rounded-full animate-scroll-dot" />
        </div>
      </a>
    </section>
  );
};

export default Hero;
