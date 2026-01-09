
import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import ImpactChart from './components/ImpactChart';
import ImpactPlanner from './components/ImpactPlanner';
import AIAssistant from './components/AIAssistant';
import DonationModal from './components/DonationModal';
import { Project, LedgerEvent, Guardian } from './types';
import { Mail, MapPin, Heart, Activity, Globe, Leaf, Zap, ShieldCheck, Play, Pause, Volume2, Search, Filter, ArrowRight, Loader2, ExternalLink, X, BarChart3, Radio, Database, Cpu, Fingerprint, Layers, Trophy, TrendingUp, ShieldAlert, Wifi, ZapOff } from 'lucide-react';
import { generateMissionAudio, decode, decodeAudioData, fetchRegionStatus, getDailyEcoBriefing } from './services/geminiService';

const FEATURED_PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Amazon Restoration Network',
    description: 'Directly restoring the lung of the world through strategic biodiversity hubs.',
    category: 'Environment',
    goal: 500000,
    raised: 342000,
    image: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&q=80',
    location: 'the Amazon'
  },
  {
    id: 'p2',
    title: 'Solar Water Infrastructure',
    description: 'Providing long-term drought resilience for the Sub-Saharan agricultural sector.',
    category: 'Health',
    goal: 250000,
    raised: 185000,
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80',
    location: 'Chad'
  },
  {
    id: 'p3',
    title: 'Permaculture Academy',
    description: 'Empowering local youth with the skills to turn arid land into sustainable food forests.',
    category: 'Education',
    goal: 120000,
    raised: 45000,
    image: 'https://images.unsplash.com/photo-1594489428504-5c0c480a15fd?auto=format&fit=crop&q=80',
    location: 'Tanzania'
  }
];

const LEADERBOARD_GUARDIANS = [
  { id: '0x88A2', amount: 50000, tier: 'Apex', status: 'Online' },
  { id: '0x44F1', amount: 25000, tier: 'Guardian', status: 'Online' },
  { id: '0x99B3', amount: 15000, tier: 'Sentinel', status: 'Idle' },
  { id: '0x12C8', amount: 8000, tier: 'Ally', status: 'Online' },
];

const App: React.FC = () => {
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const [selectedProjectForDonation, setSelectedProjectForDonation] = useState<Project | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [dailyBriefing, setDailyBriefing] = useState<string>('Syncing planetary data...');
  const [activeRadar, setActiveRadar] = useState(0);

  useEffect(() => {
    getDailyEcoBriefing().then(setDailyBriefing);
  }, []);

  const openDonationModal = (project?: Project) => {
    setSelectedProjectForDonation(project || null);
    setIsDonationModalOpen(true);
  };

  const closeDonationModal = () => {
    setIsDonationModalOpen(false);
    setSelectedProjectForDonation(null);
  };

  const audioContextRef = useRef<AudioContext | null>(null);
  const audioSourceRef = useRef<AudioBufferSourceNode | null>(null);

  const filteredProjects = FEATURED_PROJECTS.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#05080a] text-slate-200">
      <Navbar onDonateClick={() => openDonationModal()} />
      
      <main>
        <Hero onDonateClick={() => openDonationModal()} />

        {/* Live Network Pulse Header */}
        <div className="bg-[#0a0f12] py-4 border-b border-white/5 relative z-20">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500">Global Mesh: Active</span>
              </div>
              <div className="flex items-center space-x-2">
                <Wifi className="h-3 w-3 text-slate-500" />
                <span className="text-[10px] font-bold text-slate-500 uppercase">Field Nodes: 14,204 Synced</span>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <span className="text-[10px] font-bold text-slate-600 uppercase">Latency: 12ms</span>
              <span className="text-[10px] font-bold text-slate-600 uppercase">Uptime: 99.99%</span>
            </div>
          </div>
        </div>

        {/* Guardian Hub: High-Tech Dashboard */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.05),transparent)]"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Left Column: Metrics & Radar */}
              <div className="lg:col-span-8 space-y-12">
                <div className="glass-morphism rounded-[3rem] p-12 border-white/10 glow-border relative overflow-hidden group">
                  <div className="absolute -top-10 -right-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px] group-hover:bg-emerald-500/20 transition-all duration-1000"></div>
                  <div className="flex items-center justify-between mb-16">
                    <div className="flex items-center space-x-5">
                      <div className="p-4 bg-emerald-500/20 rounded-2xl border border-emerald-500/30">
                        <Activity className="h-8 w-8 text-emerald-400" />
                      </div>
                      <div>
                        <h2 className="text-4xl font-black tracking-tight italic">Planetary Pulse</h2>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Real-time Biosphere Telemetry</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-5xl font-black text-white italic">74.2<span className="text-xl text-emerald-500 ml-2">↑</span></span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-8">
                       <div className="p-8 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-all">
                          <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-4">Core Briefing</p>
                          <div className="text-slate-300 text-lg leading-relaxed font-light italic">
                            {dailyBriefing.split('\n').slice(0, 3).map((line, i) => (
                              <p key={i} className="mb-4 flex items-start">
                                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2.5 mr-4 flex-shrink-0"></span>
                                {line.replace(/^\*+/, '')}
                              </p>
                            ))}
                          </div>
                       </div>
                       <div className="grid grid-cols-2 gap-6">
                          <div className="bg-emerald-600 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group/btn cursor-pointer" onClick={() => openDonationModal()}>
                             <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                             <TrendingUp className="h-6 w-6 text-white mb-4" />
                             <h3 className="text-xl font-black text-white italic">Yield Boost</h3>
                             <p className="text-emerald-100 text-xs mt-1">Accelerate sequestering</p>
                          </div>
                          <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 hover:border-emerald-500/50 transition-all">
                             <Database className="h-6 w-6 text-slate-400 mb-4" />
                             <h3 className="text-xl font-black text-white italic">Vault</h3>
                             <p className="text-slate-500 text-xs mt-1">3.4M Verified Assets</p>
                          </div>
                       </div>
                    </div>
                    
                    <div className="relative aspect-square flex items-center justify-center">
                       {/* SVG RADAR */}
                       <svg viewBox="0 0 200 200" className="w-full h-full opacity-60">
                          <circle cx="100" cy="100" r="95" fill="none" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="1" />
                          <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(16, 185, 129, 0.1)" strokeWidth="1" />
                          <circle cx="100" cy="100" r="45" fill="none" stroke="rgba(16, 185, 129, 0.1)" strokeWidth="1" />
                          <line x1="100" y1="5" x2="100" y2="195" stroke="rgba(16, 185, 129, 0.1)" strokeWidth="1" />
                          <line x1="5" y1="100" x2="195" y2="100" stroke="rgba(16, 185, 129, 0.1)" strokeWidth="1" />
                          {/* Pulsing Dots */}
                          <circle cx="140" cy="60" r="4" fill="#10b981">
                            <animate attributeName="opacity" values="1;0;1" dur="2s" repeatCount="indefinite" />
                          </circle>
                          <circle cx="70" cy="130" r="3" fill="#3b82f6">
                            <animate attributeName="opacity" values="1;0;1" dur="3s" repeatCount="indefinite" />
                          </circle>
                       </svg>
                       <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                          <Globe className="h-16 w-16 text-emerald-500/40 mb-2 animate-spin-slow" />
                          <span className="text-[10px] font-black uppercase text-emerald-500 tracking-[0.4em]">Field Radar</span>
                       </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Leaderboard & Network Stats */}
              <div className="lg:col-span-4 space-y-12">
                <div className="glass-morphism rounded-[3rem] p-10 border-white/10 relative overflow-hidden h-full flex flex-col">
                  <div className="flex items-center space-x-4 mb-10">
                    <Trophy className="h-6 w-6 text-amber-500" />
                    <h3 className="text-2xl font-black italic">Network Guardians</h3>
                  </div>
                  
                  <div className="flex-grow space-y-6">
                    {LEADERBOARD_GUARDIANS.map((g, i) => (
                      <div key={i} className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-emerald-500/30 transition-all group">
                        <div className="flex items-center space-x-5">
                          <div className={`w-2 h-2 rounded-full ${g.status === 'Online' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-700'}`}></div>
                          <div>
                            <p className="font-bold text-white group-hover:text-emerald-400 transition-colors font-mono">{g.id}</p>
                            <p className="text-[9px] font-black uppercase tracking-widest text-slate-500">{g.tier} Level</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-black text-white">${g.amount.toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-12 pt-10 border-t border-white/5">
                    <div className="flex items-center justify-between mb-8">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Total Pooled Credits</span>
                      <span className="text-xl font-black text-white italic">$12.4M</span>
                    </div>
                    <button onClick={() => openDonationModal()} className="w-full py-5 bg-white text-slate-900 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-emerald-400 hover:text-white transition-all shadow-2xl">
                      Join Protocol
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Global Impact Grid */}
        <section className="py-20 bg-emerald-600 text-white rounded-[10rem] relative z-20 shadow-2xl mx-4 sm:mx-8">
          <ImpactPlanner />
        </section>

        {/* Project Section: The Registry */}
        <section id="projects" className="py-48 bg-white text-slate-900 rounded-[10rem] -mt-20 pt-48 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-16">
              <div className="max-w-3xl">
                <span className="text-emerald-600 font-black uppercase tracking-[0.6em] text-xs block mb-8">Open Registry</span>
                <h2 className="text-7xl md:text-9xl font-bold mb-10 tracking-tighter leading-[0.8] italic">Verified <span className="text-emerald-600">Assets</span>.</h2>
                <p className="text-slate-500 text-3xl font-light italic leading-relaxed">Immutable proof of restoration for every biome.</p>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center gap-6 bg-slate-100 p-4 rounded-[3rem] shadow-xl border border-slate-200">
                <div className="relative flex items-center px-6">
                  <Search className="h-6 w-6 text-slate-400 mr-4" />
                  <input 
                    type="text" 
                    placeholder="Search IDs..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-transparent border-none outline-none text-xl font-bold w-48 placeholder:text-slate-300"
                  />
                </div>
                <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
                <select 
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="bg-transparent border-none outline-none text-xl font-bold text-emerald-600 cursor-pointer pr-8"
                >
                  <option>All Tiers</option>
                  <option>Environment</option>
                  <option>Health</option>
                  <option>Education</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
              {filteredProjects.map((project) => (
                <div key={project.id} onClick={() => openDonationModal(project)}>
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cinematic Stats: Biometric Confirmation */}
        <section className="py-40 relative">
          <ImpactChart />
        </section>

        {/* Global Hubs: Interactive Map Representation */}
        <section className="py-40 relative overflow-hidden bg-black text-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div>
                <span className="text-emerald-500 font-black uppercase tracking-[0.5em] text-xs block mb-8">Mesh Network</span>
                <h2 className="text-6xl md:text-8xl font-black mb-12 tracking-tighter leading-none italic">Omni-Presence <span className="text-emerald-500">Field Logs</span>.</h2>
                <div className="space-y-12">
                   {[
                     { region: 'Amazon Basin', load: '94%', health: 'Excellent', node: 'AMZ-01' },
                     { region: 'Sahel Green Belt', load: '42%', health: 'Critical', node: 'SHL-04' },
                     { region: 'Sumatran Jungle', load: '78%', health: 'Stable', node: 'SUM-09' },
                   ].map((hub, i) => (
                     <div key={i} className="flex items-center justify-between p-8 border border-white/5 rounded-3xl hover:bg-white/5 transition-all group cursor-pointer">
                        <div className="flex items-center space-x-8">
                          <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-emerald-500 group-hover:text-black transition-all">
                             <Radio className="h-6 w-6" />
                          </div>
                          <div>
                            <h4 className="text-2xl font-bold italic tracking-tight">{hub.region}</h4>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Terminal: {hub.node}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-black text-white italic">{hub.load}</p>
                          <p className={`text-[10px] font-black uppercase tracking-widest ${hub.health === 'Critical' ? 'text-red-500' : 'text-emerald-500'}`}>{hub.health}</p>
                        </div>
                     </div>
                   ))}
                </div>
              </div>
              <div className="relative">
                 <div className="absolute inset-0 bg-emerald-500/10 blur-[120px] rounded-full"></div>
                 <div className="relative glass-morphism p-1 rounded-[5rem] overflow-hidden border-white/5">
                    <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80" className="w-full h-[600px] object-cover rounded-[5rem] opacity-50 mix-blend-screen" />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <div className="w-full h-full relative">
                          {/* Animated Pings */}
                          <div className="absolute top-[30%] left-[25%] w-4 h-4 bg-emerald-500 rounded-full animate-ping"></div>
                          <div className="absolute top-[60%] left-[50%] w-4 h-4 bg-emerald-500 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
                          <div className="absolute top-[40%] left-[75%] w-4 h-4 bg-emerald-500 rounded-full animate-ping" style={{animationDelay: '2s'}}></div>
                       </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* Secure Comms: Contact Footer */}
        <section id="contact" className="py-48 bg-[#05080a]">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <h2 className="text-5xl md:text-8xl font-black text-white mb-12 tracking-tighter italic">Establish <span className="text-emerald-500">Secure Uplink</span>.</h2>
            <p className="text-slate-500 text-2xl font-light italic mb-20">Direct protocol communication for high-value impact partners.</p>
            <form className="max-w-2xl mx-auto space-y-8" onSubmit={e => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <input type="text" placeholder="Identity / Org" className="w-full px-10 py-6 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-emerald-500 text-white font-bold italic" />
                <input type="email" placeholder="Protocol Email" className="w-full px-10 py-6 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-emerald-500 text-white font-bold italic" />
              </div>
              <textarea placeholder="Message Payload..." rows={4} className="w-full px-10 py-8 bg-white/5 border border-white/10 rounded-[2rem] outline-none focus:border-emerald-500 text-white font-bold italic"></textarea>
              <button className="w-full py-8 bg-emerald-600 text-white rounded-[2rem] font-black text-2xl shadow-3xl hover:bg-emerald-700 hover:-translate-y-2 transition-all italic uppercase tracking-tighter">
                Transmit Link
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-black py-40 border-t border-white/5 overflow-hidden relative">
        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 text-[20rem] font-black text-white/[0.02] uppercase italic pointer-events-none">EcoHeart</div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Heart className="h-16 w-16 text-emerald-500 mx-auto mb-12 animate-pulse" fill="currentColor" />
          <p className="text-slate-500 text-xl font-light italic max-w-xl mx-auto mb-20 leading-relaxed">
            "We do not inherit the Earth from our ancestors; we borrow it from our children. EcoHeart Global ensures that debt is repaid with interest."
          </p>
          <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/5 pt-20 text-[10px] font-black tracking-[0.6em] uppercase text-slate-700">
            <p>© 2024 EcoHeart Global // Planetary Restoration Protocol</p>
            <div className="flex space-x-12 mt-12 md:mt-0">
               <a href="#" className="hover:text-emerald-500 transition-colors">Privacy</a>
               <a href="#" className="hover:text-emerald-500 transition-colors">Ethics</a>
               <a href="#" className="hover:text-emerald-500 transition-colors">Nodes</a>
            </div>
          </div>
        </div>
      </footer>

      <AIAssistant />
      <DonationModal isOpen={isDonationModalOpen} onClose={closeDonationModal} project={selectedProjectForDonation} />
    </div>
  );
};

export default App;
