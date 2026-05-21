
import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Landing: React.FC = () => {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.from(textRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        delay: 0.2
      });

      gsap.from('.hero-sub', {
        y: 20,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 0.8
      });

      // Animated background blobs
      gsap.to('.blob-1', {
        x: 100,
        y: -50,
        duration: 15,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
      gsap.to('.blob-2', {
        x: -80,
        y: 60,
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      // Reveal features
      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: '.features-grid',
          start: 'top 80%',
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const features = [
    { title: 'AI Driven', desc: 'Powered by Gemini 2.5 Flash for the most realistic renders.' },
    { title: 'Any Platform', desc: 'Presets for YouTube, Instagram, and Twitch.' },
    { title: 'Cloud Sync', desc: 'Access your generation history anywhere, anytime.' },
    { title: 'Custom Styles', desc: 'Choose from Anime, Cyberpunk, 3D Render, and more.' }
  ];

  return (
    <div ref={heroRef} className="relative min-h-screen overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-600/20 blur-[150px] rounded-full blob-1 -z-10"></div>
      <div className="absolute bottom-[5%] left-[-10%] w-[400px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full blob-2 -z-10"></div>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 max-w-7xl mx-auto text-center">
        <div className="inline-block px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-xs font-bold tracking-widest uppercase mb-8 hero-sub">
          The Future of Thumbnail Design
        </div>
        <h1 ref={textRef} className="font-heading text-6xl md:text-8xl font-bold leading-none mb-8 tracking-tighter">
          Create Viral Thumbnails <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400">
            In Seconds.
          </span>
        </h1>
        <p className="max-w-2xl mx-auto text-white/50 text-lg md:text-xl mb-12 hero-sub leading-relaxed">
          Unlock the power of Gemini AI to generate eye-catching, high-conversion thumbnails for your content. No design skills required.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center hero-sub">
          <button 
            onClick={() => navigate('/generate')}
            className="px-10 py-5 bg-white text-black font-bold rounded-2xl hover:bg-purple-50 transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.2)]"
          >
            Start Generating Free
          </button>
          <button 
            onClick={() => navigate('/gallery')}
            className="px-10 py-5 glass border border-white/10 text-white font-bold rounded-2xl hover:bg-white/5 transition-all duration-300 hover:scale-105"
          >
            Explore Showcase
          </button>
        </div>
      </section>

      {/* Social Proof Placeholder */}
      <section className="py-20 px-6 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto opacity-40 grayscale flex flex-wrap justify-around gap-12 items-center">
          <span className="text-2xl font-bold font-heading italic">YouTube</span>
          <span className="text-2xl font-bold font-heading italic">Twitch</span>
          <span className="text-2xl font-bold font-heading italic">Adobe</span>
          <span className="text-2xl font-bold font-heading italic">Vimeo</span>
          <span className="text-2xl font-bold font-heading italic">Canva</span>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-heading font-bold mb-16 text-center">Engineered for Creators</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 features-grid">
          {features.map((feature, i) => (
            <div key={i} className="feature-card glass p-8 rounded-3xl group hover:border-purple-500/50 transition-all duration-500 hover:-translate-y-2 cursor-default">
              <div className="w-12 h-12 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 text-purple-400 font-bold group-hover:bg-purple-500 group-hover:text-white transition-colors duration-300">
                0{i + 1}
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-white/40 leading-relaxed text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Landing;
