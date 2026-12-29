import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Copy, Check } from 'lucide-react';
import { personalInfo } from '../data/mock';
import { LinkedinIcon, GithubIcon } from './SocialIcons';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;
    const formattedBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(formattedBody)}`;

    window.location.href = mailtoUrl;
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 4500);
  };

  const contactCards = [
    {
      icon: Mail,
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      external: false,
      canCopy: true,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone.replace(/\s+/g, '')}`,
      external: false,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: personalInfo.location,
      href: null,
      external: false,
    },
    {
      icon: LinkedinIcon,
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      href: personalInfo.linkedin,
      external: true,
    },
    {
      icon: GithubIcon,
      label: 'GitHub',
      value: 'github.com/rameshwar0',
      href: personalInfo.github,
      external: true,
    },
  ];

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have a project, Unity/XR role, or multiplayer architecture challenge in mind? Let&apos;s connect.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-12">
          {/* Contact info cards */}
          <div className="space-y-4 min-w-0">
            <h3 className="text-2xl font-bold text-white mb-5">Contact Information</h3>
            {contactCards.map((card) => {
              const IconComponent = card.icon;
              const linkProps = card.href
                ? {
                    href: card.href,
                    ...(card.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
                  }
                : {};

              if (card.canCopy) {
                return (
                  <div
                    key={card.label}
                    className="flex items-center justify-between gap-3 p-4 bg-gradient-to-r from-gray-900/60 to-gray-800/30 rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 card-hover text-left min-w-0"
                  >
                    <a {...linkProps} className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                      <div className="p-3 rounded-lg bg-cyan-400/10 text-cyan-400 flex-shrink-0">
                        <IconComponent size={21} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">{card.label}</p>
                        <p className="text-gray-200 font-medium text-sm sm:text-base truncate">{card.value}</p>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="px-2.5 py-1.5 rounded-lg bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-300 text-xs font-semibold inline-flex items-center gap-1.5 flex-shrink-0 transition-colors cursor-pointer"
                    >
                      {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                );
              }

              const Wrapper = card.href ? 'a' : 'div';
              return (
                <Wrapper
                  key={card.label}
                  {...linkProps}
                  className="flex items-center gap-3 sm:gap-4 p-4 bg-gradient-to-r from-gray-900/60 to-gray-800/30 rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 card-hover text-left min-w-0"
                >
                  <div className="p-3 rounded-lg bg-cyan-400/10 text-cyan-400 flex-shrink-0">
                    <IconComponent size={21} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">{card.label}</p>
                    <p className="text-gray-200 font-medium text-sm sm:text-base truncate">{card.value}</p>
                  </div>
                </Wrapper>
              );
            })}
          </div>

          {/* Contact form */}
          <div className="min-w-0 bg-gradient-to-br from-gray-900/60 to-gray-800/30 p-6 sm:p-8 rounded-xl border border-cyan-500/20">
            <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 gap-4 text-center">
                <CheckCircle size={52} className="text-cyan-400" />
                <p className="text-gray-200 text-lg font-medium">
                  Opening your email client with your message ready!
                </p>
                <p className="text-gray-400 text-sm">
                  You can also email directly at{' '}
                  <span className="text-cyan-300 break-all">{personalInfo.email}</span>
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-semibold text-gray-300 mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-gray-800/60 border border-cyan-500/20 rounded-lg px-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-cyan-400/70 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-semibold text-gray-300 mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-gray-800/60 border border-cyan-500/20 rounded-lg px-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-cyan-400/70 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-semibold text-gray-300 mb-1.5">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder="Project or role inquiry"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full bg-gray-800/60 border border-cyan-500/20 rounded-lg px-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-cyan-400/70 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-gray-300 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Your message..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full bg-gray-800/60 border border-cyan-500/20 rounded-lg px-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-cyan-400/70 transition-colors resize-none"
                  />
                </div>
                <button type="submit" className="w-full glow-button py-3">
                  <Send size={18} />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
