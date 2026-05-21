
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-black/40">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gradient-to-tr from-purple-600 to-pink-500 rounded-md"></div>
          <span className="font-heading font-bold text-lg tracking-tighter">Thumb<span className="text-purple-400">AI</span></span>
        </div>
        <p className="text-white/40 text-sm">© 2024 ThumbAI. Built with Gemini 2.5 Flash.</p>
        <div className="flex gap-6">
          <a href="#" className="text-white/40 hover:text-white transition-colors">Twitter</a>
          <a href="#" className="text-white/40 hover:text-white transition-colors">Github</a>
          <a href="#" className="text-white/40 hover:text-white transition-colors">Privacy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
