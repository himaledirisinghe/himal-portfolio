import React from 'react';
import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-darker py-8 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center">
        {/* This line is updated: 
        1. Used dynamic year {new Date().getFullYear()} for accuracy.
        2. Added the copyright symbol (&copy;).
        3. Wrapped name in a functional <a> tag (link placeholder used).
    */}
        <p className="text-slate-500 text-sm flex items-center justify-center gap-1">
          &copy; {new Date().getFullYear()} | Designed & Built by
          <a
            href="https://linkedin.com/in/himal-edirisinghe" // Replace with actual link
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-white transition duration-150" // Used original color class
          >
            Himal Edirisinghe
          </a>
        </p>
        {/* This line is unchanged, keeping your original text and classes. */}
        <p className="text-slate-600 text-xs mt-2">
          React • Tailwind • TypeScript • Framer Motion
        </p>
      </div>
    </footer>
  );
};