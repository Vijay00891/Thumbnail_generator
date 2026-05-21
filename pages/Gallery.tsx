
import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import { GenerationHistory } from '../types';

const Gallery: React.FC = () => {
  const [history, setHistory] = useState<GenerationHistory[]>([]);

  useEffect(() => {
    const data = localStorage.getItem('thumbai_history');
    if (data) {
      setHistory(JSON.parse(data));
    }

    gsap.from('.gallery-title', { opacity: 0, y: 30, duration: 1, ease: 'power3.out' });
    gsap.from('.gallery-item', { 
      opacity: 0, 
      scale: 0.9, 
      stagger: 0.1, 
      duration: 0.8, 
      delay: 0.3,
      ease: 'back.out(1.7)' 
    });
  }, []);

  const clearHistory = () => {
    if (window.confirm("Clear all generation history? This cannot be undone.")) {
      localStorage.removeItem('thumbai_history');
      setHistory([]);
    }
  };

  const deleteItem = (id: string) => {
    const filtered = history.filter(h => h.id !== id);
    setHistory(filtered);
    localStorage.setItem('thumbai_history', JSON.stringify(filtered));
  };

  const downloadImage = (url: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `thumbai-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="min-h-screen pt-40 pb-20 px-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-16 gallery-title">
        <div>
          <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tighter mb-4">Your Showcase</h1>
          <p className="text-white/40">Previously generated masterpieces saved locally.</p>
        </div>
        {history.length > 0 && (
          <button 
            onClick={clearHistory}
            className="text-white/20 hover:text-red-400 text-xs font-bold uppercase tracking-widest transition-colors mb-2"
          >
            Clear History
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="py-20 text-center glass rounded-[3rem] border-dashed border-white/10">
          <p className="text-white/20 font-medium mb-4">No creations found yet.</p>
          <a href="#/generate" className="text-purple-400 hover:text-purple-300 font-bold">Go start generating &rarr;</a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {history.map((item) => (
            <div key={item.id} className="gallery-item group relative glass rounded-3xl overflow-hidden border-white/10 transition-all duration-500 hover:border-purple-500/50">
              <div className="aspect-video bg-white/5 overflow-hidden">
                <img 
                  src={item.url} 
                  alt={item.prompt} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
              </div>
              <div className="p-6">
                <p className="text-sm text-white/70 line-clamp-2 font-medium mb-4">"{item.prompt}"</p>
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-white/30">
                  <div className="flex gap-2">
                    <span className="px-2 py-0.5 bg-white/5 rounded-md">{item.style.split(' ')[0]}</span>
                    <span className="px-2 py-0.5 bg-white/5 rounded-md">{item.aspectRatio}</span>
                  </div>
                  <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              {/* Hover Overlay Actions */}
              <div className="absolute inset-0 bg-black/80 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                 <button 
                  onClick={() => downloadImage(item.url)}
                  className="p-4 bg-white text-black rounded-full hover:scale-110 transition-transform shadow-xl"
                  title="Download"
                 >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                 </button>
                 <button 
                  onClick={() => deleteItem(item.id)}
                  className="p-4 bg-red-600/20 text-red-500 border border-red-500/20 rounded-full hover:bg-red-600 hover:text-white transition-all"
                  title="Delete"
                 >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                 </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;
