
import React from 'react';
import { ArrowRight, Globe, Zap, ShieldCheck, Activity, Target, Wifi } from 'lucide-react';

interface HeroProps {
  onDonateClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onDonateClick }) => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Multi-Layer Parallax Simulation */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover scale-110 opacity-30 mix-blend-screen"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-under-the-trees-14066-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#05080a]/60"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#05080a]/40 to-[#05080a]"></div>
        
        {/* HUD Elements */}
        <div className="absolute inset-0 pointer-events-none border-[1px] border-white/5 m-8 rounded-[4rem]"></div>
        <div className="absolute top-0 left-0 w-full h-px bg-white/5"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-white/5"></div>
        <div className="scanline"></div>
      </div>

      {/* Floating HUD Labels */}
      <div className="absolute top-40 left-20 hidden xl:block animate-float">
        <div className="space-y-4">
          <div className="flex items-center space-x-3 text-emerald-500/50">
            <Wifi className="h-4 w-4" />
            <span className="text-[10px] font-black uppercase tracking-[0.5em]">Mesh Active</span>
          </div>
          <div className="h-px w-32 bg-emerald-500/20"></div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center space-x-4 bg-emerald-500/10 border border-emerald-500/30 px-8 py-3 rounded-full mb-16 backdrop-blur-xl animate-in zoom-in-95 duration-1000">
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping"></div>
          <span className="text-[10px] font-black tracking-[0.6em] uppercase text-emerald-400">Restoration Protocol Engaged</span>
        </div>
        
        <h1 className="text-7xl md:text-9xl lg:text-[12rem] font-bold text-white mb-12 leading-[0.8] tracking-tighter italic animate-in slide-in-from-bottom-8 duration-1000">
          Earth. <span className="text-emerald-500">Verified.</span>
        </h1>
        
        <p className="max-w-3xl mx-auto text-2xl md:text-3xl text-slate-400 mb-20 leading-relaxed font-light italic animate-in fade-in duration-1000 delay-300">
          Fusing orbital telemetry with deep ecological wisdom to fund planetary balance.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 animate-in slide-in-from-bottom-12 duration-1000 delay-500">
          <button 
            onClick={onDonateClick}
            className="w-full sm:w-auto px-16 py-8 bg-emerald-600 text-white rounded-[2.5rem] text-2xl font-black hover:bg-emerald-700 transition-all flex items-center justify-center group shadow-[0_30px_60px_rgba(16,185,129,0.4)] hover:-translate-y-2 active:scale-95 italic"
          >
            Start Restoration <ArrowRight className="ml-4 h-8 w-8 group-hover:translate-x-3 transition-transform" />
          </button>
          <a 
            href="#projects"
            className="w-full sm:w-auto px-16 py-8 bg-white/5 text-white border border-white/10 backdrop-blur-3xl rounded-[2.5rem] text-2xl font-black hover:bg-white/10 transition-all text-center flex items-center justify-center group italic"
          >
            <span>Telemetry</span>
            <Target className="ml-4 h-8 w-8 opacity-40 group-hover:opacity-100 group-hover:rotate-90 transition-all" />
          </a>
        </div>
      </div>

      {/* Hero Footnotes */}
      <div className="absolute bottom-16 left-0 w-full px-20 hidden md:flex justify-between items-end opacity-40">
        <div className="text-[10px] font-black uppercase tracking-[0.5em] space-y-2">
          <p>Coord: 37.7749° N, 122.4194° W</p>
          <p>Node: SF-CORE-01</p>
        </div>
        <div className="text-right text-[10px] font-black uppercase tracking-[0.5em] space-y-2">
          <p>Version: 2.5.0-Flash</p>
          <p>Auth: Biometric Verified</p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
