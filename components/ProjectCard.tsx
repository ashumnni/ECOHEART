
import React from 'react';
import { Project } from '../types';
import { Target, Activity, ShieldCheck, Zap, Crosshair, Radar } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const percentage = Math.min(Math.round((project.raised / project.goal) * 100), 100);

  return (
    <div className="group relative bg-white rounded-[4rem] p-3 shadow-xl hover:shadow-[0_80px_120px_rgba(0,0,0,0.15)] transition-all duration-1000 hover:-translate-y-8 hover:scale-[1.04] hover:rotate-[1deg] border border-slate-100 cursor-pointer overflow-hidden transform-gpu perspective-1000">
      
      {/* Dynamic Overlay HUD on Hover */}
      <div className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <div className="absolute top-10 right-10 flex flex-col items-end space-y-2">
          <div className="flex items-center space-x-2 bg-emerald-500/10 backdrop-blur-md border border-emerald-500/20 px-3 py-1 rounded-lg">
            <Radar className="h-3 w-3 text-emerald-500 animate-pulse" />
            <span className="text-[8px] font-black uppercase text-emerald-600 tracking-widest">Tracking Node: {project.id}</span>
          </div>
          <div className="flex items-center space-x-2 bg-blue-500/10 backdrop-blur-md border border-blue-500/20 px-3 py-1 rounded-lg">
            <Crosshair className="h-3 w-3 text-blue-500 animate-spin-slow" />
            <span className="text-[8px] font-black uppercase text-blue-600 tracking-widest">Satellite Lock</span>
          </div>
        </div>
        
        {/* Corner HUD Markers */}
        <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-emerald-500/40 rounded-tl-2xl group-hover:scale-110 transition-transform"></div>
        <div className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-emerald-500/40 rounded-tr-2xl group-hover:scale-110 transition-transform"></div>
        <div className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-emerald-500/40 rounded-bl-2xl group-hover:scale-110 transition-transform"></div>
        <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-emerald-500/40 rounded-br-2xl group-hover:scale-110 transition-transform"></div>
      </div>

      {/* Image Container with Parallax Effect */}
      <div className="relative h-80 rounded-[3.5rem] overflow-hidden mb-8 shadow-inner ring-1 ring-slate-900/5">
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover transform scale-110 group-hover:scale-125 group-hover:-translate-y-4 transition-transform duration-[1.5s] ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent"></div>
        
        {/* Badges and Text Overlays */}
        <div className="absolute top-6 left-6 z-10">
          <div className="flex items-center space-x-2 bg-emerald-600 text-white px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl backdrop-blur-sm bg-opacity-90 ring-1 ring-white/20">
            <Zap className="h-3 w-3" />
            <span>{project.category}</span>
          </div>
        </div>
        
        <div className="absolute bottom-6 left-8 right-8 transform transition-transform duration-700 group-hover:-translate-y-2 z-10">
           <div className="flex items-center space-x-2 text-white/80 text-[10px] font-black uppercase tracking-[0.3em] mb-4">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span>Verified Satellite Audited</span>
           </div>
           <h3 className="text-4xl font-bold text-white leading-[0.9] tracking-tighter italic">{project.title}</h3>
           <p className="text-emerald-400/80 text-[10px] font-black uppercase tracking-widest mt-3 flex items-center">
             <MapPin className="h-3 w-3 mr-1" />
             Location: {project.location}
           </p>
        </div>
      </div>
      
      {/* Content Area */}
      <div className="px-10 pb-12">
        <p className="text-slate-500 mb-12 text-xl leading-relaxed font-light line-clamp-2 italic">
          "{project.description}"
        </p>
        
        <div className="space-y-10">
          <div className="space-y-5">
            <div className="flex justify-between items-end">
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-2">Impact Reserve Allocation</span>
                <span className="text-3xl font-black text-slate-900 tracking-tighter">
                  ${project.raised.toLocaleString()} 
                  <span className="text-slate-300 font-light text-2xl ml-2 tracking-normal">/ ${project.goal.toLocaleString()}</span>
                </span>
              </div>
              <div className="text-right">
                <span className="text-4xl font-black text-emerald-600 leading-none italic">{percentage}%</span>
              </div>
            </div>
            <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden p-1">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-1000 shadow-[0_0_20px_rgba(16,185,129,0.5)] relative"
                style={{ width: `${percentage}%` }}
              >
                <div className="absolute top-0 right-0 w-2 h-full bg-white/40 animate-pulse"></div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-10 border-t border-slate-50">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="relative group/avatar">
                  <img 
                    className="w-14 h-14 rounded-2xl border-4 border-white object-cover shadow-lg transition-all group-hover/avatar:scale-110 group-hover/avatar:z-10 group-hover/avatar:-translate-y-2"
                    src={`https://picsum.photos/seed/${project.id}${i}/150/150`}
                    alt="Guardian"
                  />
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full opacity-0 group-hover/avatar:opacity-100 transition-opacity"></div>
                </div>
              ))}
              <div className="w-14 h-14 rounded-2xl border-4 border-white bg-slate-900 flex items-center justify-center text-[10px] font-black text-emerald-400 shadow-lg transform transition-transform hover:scale-110">
                +14k
              </div>
            </div>
            <button className="bg-slate-900 text-white px-10 py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-emerald-600 transition-all shadow-2xl active:scale-95 flex items-center space-x-3 group/btn italic">
              <span>Execute Support</span>
              <Target className="h-5 w-5 group-hover/btn:rotate-180 transition-transform duration-700" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Add missing MapPin import from lucide-react in local scope if needed, 
// but it's likely already available in parent or should be imported here.
import { MapPin } from 'lucide-react';

export default ProjectCard;
