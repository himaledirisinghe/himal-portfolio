import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Send } from 'lucide-react';
import { CONTACT_INFO } from '../data';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) return;

    // Open default mail app
    const subject = encodeURIComponent(`${name} - Portfolio Inquiry`);
    const body = encodeURIComponent(message);
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen pt-24 pb-20 bg-darker flex items-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-slate-800/50 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl">
          <div className="grid md:grid-cols-2">

            {/* Info Side */}
            <div className="p-10 bg-gradient-to-br from-primary/20 to-purple-600/20">
              <h2 className="text-3xl font-bold text-white mb-6">Let's Connect</h2>
              <p className="text-slate-300 mb-8">
                I'm currently looking for new opportunities in Software Engineering and IoT Development.
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>

              <div className="space-y-6">
                <div className="flex items-center text-white">
                  <div className="w-10 h-10 rounded-full bg-slate-900/50 flex items-center justify-center mr-4">
                    <Mail size={20} className="text-primary" />
                  </div>
                  <span><a href="mailto:dhke1996@gmail.com">{CONTACT_INFO.email}</a></span>
                </div>
                <div className="flex items-center text-white">
                  <div className="w-10 h-10 rounded-full bg-slate-900/50 flex items-center justify-center mr-4">
                    <Phone size={20} className="text-primary" />
                  </div>
                  <span><a href="tel:+94768416364">{CONTACT_INFO.phone}</a></span>
                </div>
                <div className="flex items-center text-white">
                  <div className="w-10 h-10 rounded-full bg-slate-900/50 flex items-center justify-center mr-4">
                    <MapPin size={20} className="text-primary" />
                  </div>
                  <span>{CONTACT_INFO.location}</span>
                </div>
              </div>

              <div className="mt-12 flex space-x-4">
                <a href={`https://${CONTACT_INFO.linkedin}`} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-900 rounded-lg hover:bg-primary hover:text-white transition-colors text-slate-300">
                  <Linkedin size={24} />
                </a>
                <a href={`https://${CONTACT_INFO.github}`} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-900 rounded-lg hover:bg-primary hover:text-white transition-colors text-slate-300">
                  <Github size={24} />
                </a>
              </div>
            </div>

            {/* Simple Form Side */}
            <div className="p-10 bg-slate-900">
              <h3 className="text-xl font-bold text-white mb-6">Send me an email</h3>
              <form className="space-y-6" onSubmit={handleSend}>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Subject (Your Name)</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder-slate-500"
                    placeholder="Your Name"
                  />
                </div>
                {/* Email field removed as requested */}
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Message Content</label>
                  <textarea
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder-slate-500"
                    placeholder="Tell me about your project or inquiry..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-sky-600 text-white font-bold py-3 rounded-lg transition-colors shadow-lg shadow-primary/25 flex items-center justify-center"
                >
                  <Send size={18} className="mr-2" /> Open Mail App
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};