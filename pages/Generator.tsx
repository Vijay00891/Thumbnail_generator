
import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { generateThumbnail } from '../services/geminiService';
import { AspectRatio, StylePreset, GenerationHistory } from '../types';

const Generator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState<StylePreset>(StylePreset.YOUTUBE);
  const [ratio, setRatio] = useState<AspectRatio>(AspectRatio.LANDSCAPE);
  const [mood, setMood] = useState('Cinematic, Vibrant');
  const [isGenerating, setIsGenerating] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refImage, setRefImage] = useState<{ data: string, mimeType: string } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    gsap.from('.gen-panel', {
      x: -50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });
    gsap.from('.preview-panel', {
      x: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Data = (reader.result as string).split(',')[1];
        setRefImage({
          data: base64Data,
          mimeType: file.type
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!prompt) {
      setError("Please enter a concept or prompt.");
      return;
    }

    setIsGenerating(true);
    setError(null);
    setImage(null);

    // Visual loading state
    gsap.to('.progress-bar', { width: '90%', duration: 15, ease: 'power1.out' });

    try {
      const result = await generateThumbnail(prompt, style, ratio, mood, refImage || undefined);
      setImage(result);
      
      // Save to history (localStorage)
      const newEntry: GenerationHistory = {
        id: Date.now().toString(),
        url: result,
        prompt,
        style,
        aspectRatio: ratio,
        createdAt: Date.now()
      };
      const existing = JSON.parse(localStorage.getItem('thumbai_history') || '[]');
      localStorage.setItem('thumbai_history', JSON.stringify([newEntry, ...existing].slice(0, 20)));

      // Reveal animation
      setTimeout(() => {
        gsap.to('.progress-bar', { width: '100%', duration: 0.3 });
        gsap.from('.result-img', { scale: 0.9, opacity: 0, duration: 0.8, ease: 'back.out(1.7)' });
      }, 500);

    } catch (err) {
      setError("Failed to generate image. Please try again.");
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = () => {
    if (!image) return;
    const link = document.createElement('a');
    link.href = image;
    link.download = `thumbai-${Date.now()}.png`;
    link.click();
  };

  return (
    <div ref={containerRef} className="min-h-screen pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col lg:flex-row gap-10">
      
      {/* Settings Panel */}
      <div className="lg:w-1/3 space-y-8 gen-panel">
        <div className="glass p-8 rounded-[2rem] border-white/10">
          <h2 className="text-2xl font-heading font-bold mb-6">Create Your Concept</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-3">Reference Image (Optional)</label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`group relative w-full h-24 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden ${refImage ? 'border-purple-500/50 bg-purple-500/5' : 'border-white/10 hover:border-white/20 bg-white/5'}`}
              >
                {refImage ? (
                  <>
                    <img 
                      src={`data:${refImage.mimeType};base64,${refImage.data}`} 
                      className="absolute inset-0 w-full h-full object-cover opacity-40 blur-sm"
                      alt="Reference preview"
                    />
                    <div className="relative z-10 flex flex-col items-center gap-1">
                      <span className="text-white text-xs font-bold bg-black/40 px-3 py-1 rounded-full backdrop-blur-md">Image Selected</span>
                      <button 
                        onClick={(e) => { e.stopPropagation(); setRefImage(null); }}
                        className="text-[10px] text-white/40 hover:text-red-400 font-bold uppercase tracking-widest mt-1"
                      >
                        Remove
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <svg className="w-6 h-6 text-white/20 group-hover:text-white/40 mb-2 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/30">Upload Reference</span>
                  </>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-3">Thumbnail Prompt</label>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="E.g. A futuristic robot streaming video games in a neon city..."
                className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-4 focus:ring-2 focus:ring-purple-500 outline-none transition-all resize-none text-sm leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-3">Style</label>
                <select 
                  value={style}
                  onChange={(e) => setStyle(e.target.value as StylePreset)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:ring-2 focus:ring-purple-500 outline-none"
                >
                  {Object.values(StylePreset).map(p => <option key={p} value={p} className="bg-slate-900">{p.split(' ')[0]}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-3">Ratio</label>
                <select 
                  value={ratio}
                  onChange={(e) => setRatio(e.target.value as AspectRatio)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:ring-2 focus:ring-purple-500 outline-none"
                >
                  {Object.entries(AspectRatio).map(([key, value]) => <option key={value} value={value} className="bg-slate-900">{key} ({value})</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-3">Mood & Keywords</label>
              <input 
                type="text"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                placeholder="Cinematic, Dark, Dramatic..."
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:ring-2 focus:ring-purple-500 outline-none"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all duration-300 ${
                isGenerating 
                  ? 'bg-white/10 text-white/40 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:scale-[1.02] active:scale-95'
              }`}
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  Imagining...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  Generate Magic
                </>
              )}
            </button>

            {error && <p className="text-red-400 text-xs text-center font-medium animate-pulse">{error}</p>}
          </div>
        </div>

        <div className="glass p-6 rounded-[1.5rem] border-white/10">
          <p className="text-[10px] text-white/30 uppercase font-bold tracking-[0.2em] mb-3">Pro Tip</p>
          <p className="text-xs text-white/60 leading-relaxed italic">"Adding lighting keywords like 'Soft backlight' or 'Volumetric fog' significantly improves realism."</p>
        </div>
      </div>

      {/* Preview Section */}
      <div className="flex-1 preview-panel" ref={previewRef}>
        <div className="relative glass h-full min-h-[500px] rounded-[2rem] border-white/10 flex flex-col overflow-hidden">
          
          {/* Status/Loading Bar */}
          <div className="h-1.5 w-full bg-white/5">
            <div className={`progress-bar h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all ${isGenerating ? '' : 'w-0 opacity-0'}`}></div>
          </div>

          <div className="flex-1 p-8 flex items-center justify-center">
            {!image && !isGenerating && (
              <div className="text-center space-y-4 max-w-sm">
                <div className="w-20 h-20 bg-white/5 rounded-3xl mx-auto flex items-center justify-center text-white/10">
                   <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                </div>
                <h3 className="text-xl font-heading font-medium text-white/30">Your Masterpiece Awaits</h3>
                <p className="text-sm text-white/20">Fill in the details on the left and click generate to see the AI in action.</p>
              </div>
            )}

            {isGenerating && (
              <div className="flex flex-col items-center gap-6">
                <div className="relative">
                  <div className="w-32 h-32 border-4 border-purple-500/10 border-t-purple-500 rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-purple-500 font-bold font-heading text-lg">AI</div>
                </div>
                <div className="text-center">
                  <p className="text-white/60 font-medium mb-1">Rendering details...</p>
                  <p className="text-[10px] text-white/20 uppercase tracking-[0.2em]">Estimated time: 10-20 seconds</p>
                </div>
              </div>
            )}

            {image && (
              <div className="w-full h-full flex items-center justify-center relative group">
                <img 
                  src={image} 
                  alt="Generated AI Thumbnail" 
                  className={`result-img shadow-2xl rounded-2xl max-w-full max-h-[80vh] object-contain transition-all duration-500 group-hover:scale-[1.01]`}
                />
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button 
                    onClick={downloadImage}
                    className="p-3 bg-black/60 hover:bg-black/90 text-white rounded-xl backdrop-blur-md transition-all shadow-xl"
                    title="Download High Res"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Action Toolbar */}
          {image && (
            <div className="p-6 bg-white/[0.02] border-t border-white/5 flex flex-wrap justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="px-3 py-1 bg-white/5 rounded-lg text-[10px] font-bold uppercase text-white/40 border border-white/5">{ratio}</div>
                <div className="px-3 py-1 bg-white/5 rounded-lg text-[10px] font-bold uppercase text-white/40 border border-white/5">{style.split(' ')[0]}</div>
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={handleGenerate}
                  className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white font-bold text-sm rounded-xl transition-all flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                  Regenerate
                </button>
                <button 
                  onClick={downloadImage}
                  className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm rounded-xl transition-all shadow-lg"
                >
                  Download PNG
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Generator;
