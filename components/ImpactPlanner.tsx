
import React, { useState } from 'react';
import { TreePine, Droplets, Cloud, ArrowRight, Info, Zap, Calculator } from 'lucide-react';

const ImpactPlanner: React.FC = () => {
  const [amount, setAmount] = useState(100);

  const treesPerDollar = 0.2;
  const waterPerDollar = 50;
  const carbonPerDollar = 0.5;

  return (
    <section className="py-40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative z-10">
            <span className="text-emerald-500 font-black uppercase tracking-[0.4em] text-xs mb-6 block">Precision Engine</span>
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-10 leading-[1.1]">The Carbon <span className="text-emerald-500 italic">Synthesizer</span>.</h2>
            <p className="text-slate-400 text-2xl font-light mb-16 leading-relaxed italic max-w-xl">
              Simulate your impact protocol. Every cent is mapped to a physical restoration event, verified via sub-meter satellite auditing.
            </p>
            
            <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[4rem] p-12 shadow-3xl glow-border">
              <div className="mb-16">
                <div className="flex justify-between items-end mb-8">
                  <div className="flex items-center space-x-3">
                    <Calculator className="h-6 w-6 text-slate-500" />
                    <label className="text-slate-300 font-bold uppercase tracking-widest text-xs">Target Allocation (Monthly)</label>
                  </div>
                  <span className="text-6xl font-black text-white italic tracking-tighter">${amount}</span>
                </div>
                <input 
                  type="range" 
                  min="50" 
                  max="5000" 
                  step="50"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full h-3 bg-slate-800 rounded-full appearance-none cursor-pointer accent-emerald-500 mb-4"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">
                  <span>Min Buffer</span>
                  <span>Corporate Protocol</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/5 flex flex-col items-center text-center group hover:bg-emerald-500/10 transition-all hover:-translate-y-2">
                  <TreePine className="h-10 w-10 text-emerald-400 mb-6 group-hover:scale-110 transition-transform" />
                  <span className="text-4xl font-black text-white mb-2">{Math.floor(amount * treesPerDollar)}</span>
                  <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Biomass Added</span>
                </div>
                <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/5 flex flex-col items-center text-center group hover:bg-blue-500/10 transition-all hover:-translate-y-2">
                  <Droplets className="h-10 w-10 text-blue-400 mb-6 group-hover:scale-110 transition-transform" />
                  <span className="text-4xl font-black text-white mb-2">{(amount * waterPerDollar).toLocaleString()}L</span>
                  <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Clean Aqua Flow</span>
                </div>
                <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/5 flex flex-col items-center text-center group hover:bg-slate-400/10 transition-all hover:-translate-y-2">
                  <Cloud className="h-10 w-10 text-slate-400 mb-6 group-hover:scale-110 transition-transform" />
                  <span className="text-4xl font-black text-white mb-2">{Math.floor(amount * carbonPerDollar)}kg</span>
                  <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">CO2 Sequestered</span>
                </div>
              </div>

              <div className="mt-12 flex items-center justify-between p-6 bg-emerald-500/10 rounded-3xl border border-emerald-500/20">
                <div className="flex items-center space-x-3 text-emerald-400">
                  <Zap className="h-5 w-5 animate-pulse" />
                  <span className="text-sm font-bold tracking-tight">Real-time synchronization with Field Hubs.</span>
                </div>
                <button className="flex items-center space-x-2 text-white font-black text-xs uppercase tracking-widest hover:text-emerald-400 transition-colors group">
                  <span>Audit Formula</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          <div className="relative group perspective-1000">
             <div className="absolute -inset-4 bg-emerald-500/20 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity"></div>
             <div className="grid grid-cols-2 gap-6 relative">
                <div className="space-y-6">
                  <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb773b09?auto=format&fit=crop&q=80" className="w-full h-80 object-cover rounded-[3rem] shadow-3xl hover:scale-[1.05] transition-transform duration-700 ring-1 ring-white/10" />
                  <img src="https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80" className="w-full h-64 object-cover rounded-[3rem] shadow-3xl hover:scale-[1.05] transition-transform duration-700 ring-1 ring-white/10" />
                </div>
                <div className="space-y-6 pt-12">
                   <img src="https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&q=80" className="w-full h-64 object-cover rounded-[3rem] shadow-3xl hover:scale-[1.05] transition-transform duration-700 ring-1 ring-white/10" />
                   <img src="https://images.unsplash.com/photo-1588615419958-4171619c7032?auto=format&fit=crop&q=80" className="w-full h-80 object-cover rounded-[3rem] shadow-3xl hover:scale-[1.05] transition-transform duration-700 ring-1 ring-white/10" />
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactPlanner;
