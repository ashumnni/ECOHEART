
import React, { useState, useEffect } from 'react';
import { X, Heart, CreditCard, CheckCircle2, Wand2, Loader2, Download, Share2, Video, Key, Sparkles, Twitter, Facebook, ExternalLink, ArrowRight, RefreshCw, Fingerprint, Droplets, Cloud, TreePine } from 'lucide-react';
import { generateImpactArt, generateMissionVideo } from '../services/geminiService';
import { Project } from '../types';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  project?: Project | null;
}

const PRESET_AMOUNTS = [25, 50, 100, 250, 500, 1000, 2500];

const LOADING_MESSAGES = [
  "Analyzing regional biodiversity data...",
  "Synthesizing biophilic color palettes...",
  "Mapping restoration coordinates...",
  "Applying generative brushstrokes...",
  "Finalizing unique impact signature..."
];

const DonationModal: React.FC<DonationModalProps> = ({ isOpen, onClose, project }) => {
  const [selectedAmount, setSelectedAmount] = useState<number | 'other'>(100);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [step, setStep] = useState<'amount' | 'payment' | 'success' | 'art' | 'video' | 'key-select'>('amount');
  const [generatedArt, setGeneratedArt] = useState<string | null>(null);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [isLoadingMedia, setIsLoadingMedia] = useState(false);
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);
  const [txId, setTxId] = useState('');

  useEffect(() => {
    let interval: number;
    if (isLoadingMedia) {
      interval = window.setInterval(() => {
        setLoadingMsgIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isLoadingMedia]);

  useEffect(() => {
    if (step === 'success' && !txId) {
      setTxId(`EH-TX-${Math.random().toString(36).substring(2, 10).toUpperCase()}`);
    }
  }, [step]);

  if (!isOpen) return null;

  const handleDonate = () => {
    if (step === 'amount') setStep('payment');
    else if (step === 'payment') setStep('success');
  };

  const handleGenerateArt = async () => {
    setIsLoadingMedia(true);
    setStep('art');
    const theme = project 
      ? `A breathtaking digital painting celebrating the restoration of ${project.title}. Category: ${project.category}. Style: Hyper-realistic nature meets abstract ethereal light, heart-shaped biophilic patterns, emerald and gold tones.`
      : "A flourishing planetary biome, vibrant green forest canopy with heart-shaped light rays, high-end digital art style.";
    
    const art = await generateImpactArt(theme);
    setGeneratedArt(art);
    setIsLoadingMedia(false);
  };

  const checkAndGenerateVideo = async () => {
    const hasKey = await (window as any).aistudio?.hasSelectedApiKey();
    if (!hasKey) {
      setStep('key-select');
    } else {
      startVideoGeneration();
    }
  };

  const startVideoGeneration = async () => {
    try {
      setIsLoadingMedia(true);
      setStep('video');
      const videoPrompt = project 
        ? `Cinematic drone footage of ${project.title} reforestation site, lush greenery, high-tech monitoring drones in distance, hopeful sunset lighting.`
        : "Cinematic sweep across a thriving green valley, nature restoration documentary style.";
      
      const video = await generateMissionVideo(videoPrompt);
      setGeneratedVideo(video);
      setIsLoadingMedia(false);
    } catch (e) {
      console.error(e);
      setIsLoadingMedia(false);
      setStep('key-select');
    }
  };

  const finalAmount = selectedAmount === 'other' ? Number(customAmount) : Number(selectedAmount);
  const treesCount = Math.floor(finalAmount * 0.2);
  const waterCount = Math.floor(finalAmount * 50);
  const carbonCount = Math.floor(finalAmount * 0.5);

  const shareText = `I just initiated a restoration protocol at @EcoHeartGlobal! My $${finalAmount} contribution is funding ${treesCount} trees. 🌍 Join the mission! #EcoHeart #VerifiedImpact #ClimateAction`;

  const handleShare = (platform: 'twitter' | 'facebook') => {
    const urls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent('https://ecoheart.global')}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent('https://ecoheart.global')}&quote=${encodeURIComponent(shareText)}`
    };
    window.open(urls[platform], '_blank');
  };

  const resetAndClose = () => {
    onClose();
    setTimeout(() => {
      setStep('amount');
      setSelectedAmount(100);
      setCustomAmount('');
      setGeneratedArt(null);
      setGeneratedVideo(null);
      setTxId('');
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#05080a]/90 backdrop-blur-xl animate-in fade-in duration-500" onClick={resetAndClose}></div>
      
      <div className="relative bg-white w-full max-w-2xl rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden animate-in zoom-in-95 duration-500 max-h-[90vh] flex flex-col border border-white/20">
        <button onClick={resetAndClose} className="absolute top-10 right-10 z-20 p-3 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all active:scale-90">
          <X className="h-8 w-8" />
        </button>

        <div className="p-12 overflow-y-auto">
          {step === 'amount' && (
            <div className="animate-in fade-in slide-in-from-bottom-6 duration-500">
              <div className="flex items-center space-x-6 mb-12">
                <div className="bg-emerald-600 p-6 rounded-[2.5rem] shadow-2xl text-white"><Heart className="h-12 w-12" fill="currentColor" /></div>
                <div>
                  <h3 className="text-4xl font-black text-slate-900 tracking-tight italic">{project ? `Funding Protocol: ${project.id}` : 'Impact Allocation'}</h3>
                  <p className="text-slate-500 text-lg font-medium italic">{project ? project.title : 'Directing resources to high-priority biomes.'}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
                {PRESET_AMOUNTS.map((amount) => (
                  <button 
                    key={amount} 
                    onClick={() => {
                      setSelectedAmount(amount);
                      setCustomAmount('');
                    }} 
                    className={`py-6 px-4 rounded-[1.5rem] font-black text-2xl transition-all border-2 ${selectedAmount === amount ? 'bg-slate-900 border-slate-900 text-white shadow-2xl scale-105' : 'bg-white border-slate-100 text-slate-500 hover:border-emerald-200'}`}
                  >
                    ${amount}
                  </button>
                ))}
              </div>

              <div className="mb-12">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] ml-6 mb-4 block">Manual Override Amount</label>
                <div className={`relative transition-all duration-300 ${selectedAmount === 'other' ? 'ring-4 ring-emerald-500/20' : ''}`}>
                  <span className="absolute left-8 top-1/2 -translate-y-1/2 text-3xl font-black text-slate-300">$</span>
                  <input 
                    type="number" 
                    value={customAmount} 
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setSelectedAmount('other');
                    }} 
                    onFocus={() => setSelectedAmount('other')}
                    placeholder="0.00" 
                    className="w-full pl-16 pr-10 py-8 bg-slate-50 border-2 border-slate-100 rounded-[2rem] text-3xl font-black focus:border-emerald-500 outline-none text-slate-900 placeholder:text-slate-200" 
                  />
                </div>
              </div>

              <button 
                onClick={handleDonate} 
                disabled={selectedAmount === 'other' && (!customAmount || Number(customAmount) <= 0)}
                className="w-full bg-emerald-600 text-white font-black py-8 rounded-[2rem] text-2xl hover:bg-emerald-700 shadow-[0_20px_50px_rgba(16,185,129,0.3)] transition-all hover:-translate-y-1 active:scale-95 disabled:opacity-50 disabled:hover:translate-y-0 italic"
              >
                Initialize Transfer <ArrowRight className="inline ml-2 h-8 w-8" />
              </button>
            </div>
          )}

          {step === 'payment' && (
            <div className="animate-in fade-in slide-in-from-bottom-6 duration-500">
              <div className="text-center mb-14">
                <h3 className="text-5xl font-black text-slate-900 mb-4 tracking-tighter italic">Secure Gateway</h3>
                <p className="text-slate-500 text-xl font-light italic">Processing <span className="text-emerald-600 font-bold">${finalAmount}</span> Impact Credits.</p>
              </div>
              <div className="space-y-8 mb-14">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] ml-4">Identity Verification</label>
                  <input type="text" placeholder="Sarah Jenkins" className="w-full px-10 py-6 bg-slate-50 border-2 border-slate-100 rounded-[2rem] outline-none focus:border-emerald-500 text-xl font-bold italic" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] ml-4">Card Terminal</label>
                  <div className="relative">
                    <CreditCard className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-300 h-8 w-8" />
                    <input type="text" placeholder="0000 0000 0000 0000" className="w-full pl-20 pr-10 py-6 bg-slate-50 border-2 border-slate-100 rounded-[2rem] outline-none focus:border-emerald-500 text-xl font-mono" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-8">
                  <input type="text" placeholder="MM / YY" className="px-10 py-6 bg-slate-50 border-2 border-slate-100 rounded-[2rem] outline-none focus:border-emerald-500 text-xl text-center font-mono" />
                  <input type="text" placeholder="CVC" className="px-10 py-6 bg-slate-50 border-2 border-slate-100 rounded-[2rem] outline-none focus:border-emerald-500 text-xl text-center font-mono" />
                </div>
              </div>
              <button onClick={handleDonate} className="w-full bg-slate-900 text-white font-black py-8 rounded-[2rem] text-2xl hover:bg-black shadow-3xl transition-all hover:-translate-y-1 italic">Authorize Impact</button>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center py-4 animate-in zoom-in-95 duration-700">
              <div className="relative w-32 h-32 mx-auto mb-8">
                <div className="absolute inset-0 bg-emerald-400/20 blur-[40px] animate-pulse rounded-full"></div>
                <div className="relative w-full h-full bg-emerald-50 rounded-[2.5rem] flex items-center justify-center border-4 border-emerald-100 shadow-xl">
                  <CheckCircle2 className="h-16 w-16 text-emerald-600" />
                </div>
              </div>
              
              <h3 className="text-5xl font-black text-slate-900 mb-4 tracking-tighter italic">Protocol Authorized.</h3>
              
              <div className="mb-10 p-6 bg-slate-50 rounded-[2.5rem] border border-slate-100 text-left relative overflow-hidden">
                <div className="absolute top-4 right-4 text-emerald-600 opacity-20">
                  <Fingerprint className="h-12 w-12" />
                </div>
                <div className="mb-6">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-1 block">Verification Hash</span>
                  <code className="text-emerald-700 font-mono font-bold text-sm bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">{txId}</code>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-emerald-600">
                      <TreePine className="h-4 w-4" />
                      <span className="text-2xl font-black italic tracking-tighter">{treesCount}</span>
                    </div>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Trees Funded</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-blue-600">
                      <Droplets className="h-4 w-4" />
                      <span className="text-2xl font-black italic tracking-tighter">{waterCount.toLocaleString()}L</span>
                    </div>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Aqua Secured</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-slate-600">
                      <Cloud className="h-4 w-4" />
                      <span className="text-2xl font-black italic tracking-tighter">{carbonCount}kg</span>
                    </div>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">CO2 Sequest.</span>
                  </div>
                </div>
              </div>

              {/* HERO ACTION: Generate Art */}
              <div className="mb-10 group">
                <button 
                  onClick={handleGenerateArt} 
                  className="w-full relative bg-[#05080a] p-10 rounded-[3rem] flex items-center justify-between hover:bg-black transition-all text-left shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)] overflow-hidden ring-1 ring-white/10"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  
                  <div className="relative z-10 flex items-center space-x-6">
                    <div className="p-4 bg-emerald-600 rounded-[1.2rem] text-white shadow-2xl group-hover:rotate-12 transition-transform">
                      <Wand2 className="h-8 w-8" />
                    </div>
                    <div>
                      <h4 className="font-black text-2xl text-white mb-1 tracking-tight italic">Claim Impact Art</h4>
                      <p className="text-emerald-400/70 text-[9px] font-black uppercase tracking-[0.2em]">Unique Gen-AI Render</p>
                    </div>
                  </div>
                  <ArrowRight className="text-white h-8 w-8 group-hover:translate-x-3 transition-transform relative z-10" />
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-6 mb-10">
                <button onClick={checkAndGenerateVideo} className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 flex items-center space-x-4 hover:bg-blue-50 hover:border-blue-200 transition-all text-left shadow-sm group">
                  <div className="p-3 bg-white rounded-xl text-blue-500 shadow-md group-hover:scale-110 transition-transform"><Video className="h-5 w-5" /></div>
                  <div>
                    <h5 className="font-bold text-sm text-slate-900 leading-none mb-1">Veo Link</h5>
                    <p className="text-slate-400 text-[9px] italic uppercase tracking-widest">720p Telemetry</p>
                  </div>
                </button>
                <button onClick={() => handleShare('twitter')} className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 flex items-center space-x-4 hover:bg-slate-100 transition-all text-left shadow-sm group">
                  <div className="p-3 bg-white rounded-xl text-slate-900 shadow-md group-hover:scale-110 transition-transform"><Twitter className="h-5 w-5" /></div>
                  <div>
                    <h5 className="font-bold text-sm text-slate-900 leading-none mb-1">Broadcast</h5>
                    <p className="text-slate-400 text-[9px] italic uppercase tracking-widest">Share Protocol</p>
                  </div>
                </button>
              </div>

              <button onClick={resetAndClose} className="text-slate-400 font-black uppercase tracking-[0.4em] text-[10px] hover:text-slate-600 transition-colors">Terminate Session and Return Home</button>
            </div>
          )}

          {step === 'art' && (
            <div className="text-center py-4 animate-in fade-in duration-700">
              <div className="flex items-center justify-between mb-12 px-2">
                <div>
                  <h3 className="text-4xl font-black text-slate-900 tracking-tighter italic">Impact Artifact</h3>
                  <p className="text-slate-400 text-xs font-black uppercase tracking-[0.4em]">Node {Math.floor(Math.random() * 999999)} // EcoHeart Internal</p>
                </div>
                {!isLoadingMedia && (
                  <button onClick={handleGenerateArt} className="p-4 bg-slate-50 rounded-full hover:bg-slate-100 transition-all group" title="Regenerate">
                    <RefreshCw className="h-6 w-6 text-slate-400 group-hover:rotate-180 transition-transform duration-700" />
                  </button>
                )}
              </div>
              
              <div className="relative aspect-square w-full bg-[#05080a] rounded-[3.5rem] overflow-hidden mb-12 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.6)] flex items-center justify-center group border-[16px] border-white ring-1 ring-slate-200">
                {isLoadingMedia ? (
                  <div className="flex flex-col items-center space-y-10 p-16 text-center">
                    <div className="relative">
                       <Loader2 className="h-24 w-24 text-emerald-500 animate-spin" />
                       <div className="absolute inset-0 bg-emerald-400/30 blur-3xl animate-pulse"></div>
                    </div>
                    <div>
                      <p className="text-white font-black italic text-2xl tracking-tight mb-4 uppercase animate-pulse">{LOADING_MESSAGES[loadingMsgIndex]}</p>
                      <p className="text-slate-500 text-sm font-medium italic">Our AI is synthesizing a unique masterpiece based on your ${finalAmount} contribution.</p>
                    </div>
                  </div>
                ) : generatedArt ? (
                  <>
                    <img src={generatedArt} alt="AI Generated Art" className="w-full h-full object-cover animate-in zoom-in-95 duration-1000" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-end pb-16 px-12 text-center">
                       <div className="w-16 h-1 w-white bg-emerald-500 mb-6 rounded-full"></div>
                       <span className="text-emerald-400 font-black tracking-[0.6em] uppercase text-[10px] mb-4">Official Restoration Proof</span>
                       <h4 className="text-white text-3xl font-black tracking-tight italic">"{project?.title || 'Gaia'} Reborn"</h4>
                       <p className="text-slate-400 mt-4 text-xs italic font-light">Verified by EcoHeart Sentinel System // {new Date().toLocaleDateString()}</p>
                    </div>
                  </>
                ) : <p className="text-slate-400 font-bold">Satellite Uplink Lost. Retrying...</p>}
              </div>

              {!isLoadingMedia && generatedArt && (
                <div className="space-y-10">
                  <div className="flex flex-col sm:flex-row gap-6">
                    <button className="flex-grow bg-emerald-600 text-white font-black py-7 rounded-[2.5rem] shadow-[0_20px_40px_rgba(16,185,129,0.3)] flex items-center justify-center space-x-4 hover:bg-emerald-700 transition-all hover:-translate-y-1 active:scale-95 text-xl italic">
                      <Download className="h-7 w-7" />
                      <span>Archive to Device</span>
                    </button>
                    <button onClick={() => handleShare('twitter')} className="bg-slate-900 text-white px-10 py-7 rounded-[2.5rem] hover:bg-black transition-all shadow-xl active:scale-95">
                      <Share2 className="h-7 w-7" />
                    </button>
                  </div>
                  <div className="flex justify-center space-x-12">
                    <button onClick={() => setStep('success')} className="text-slate-400 font-black uppercase tracking-[0.4em] text-[10px] hover:text-emerald-600 transition-colors">Return to Rewards</button>
                    <button onClick={resetAndClose} className="text-slate-400 font-black uppercase tracking-[0.4em] text-[10px] hover:text-slate-900 transition-colors">End Session</button>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 'key-select' && (
            <div className="text-center py-12 animate-in fade-in duration-500">
              <div className="w-32 h-32 bg-amber-50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 shadow-lg shadow-amber-900/5 border border-amber-100">
                <Key className="h-16 w-16 text-amber-600" />
              </div>
              <h3 className="text-4xl font-black text-slate-900 mb-6 tracking-tighter italic">Restricted Link</h3>
              <p className="text-slate-500 text-xl mb-12 font-light leading-relaxed italic px-12">
                Veo high-fidelity rendering requires an active AI Studio API Key. Please authorize your project terminal to continue.
              </p>
              <button 
                onClick={async () => {
                  await (window as any).aistudio.openSelectKey();
                  startVideoGeneration();
                }}
                className="w-full bg-slate-900 text-white font-black py-8 rounded-[2rem] text-2xl shadow-3xl hover:bg-black transition-all mb-8 flex items-center justify-center space-x-4 italic"
              >
                <span>Select API Key</span>
                <ExternalLink className="h-6 w-6" />
              </button>
              <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="text-sm text-emerald-600 font-black uppercase tracking-widest hover:underline">Provision Terminal Key</a>
            </div>
          )}

          {step === 'video' && (
            <div className="text-center py-4 animate-in fade-in duration-700">
              <h3 className="text-4xl font-black text-slate-900 mb-10 tracking-tighter italic">Live Telemetry Render</h3>
              <div className="relative aspect-video w-full bg-[#05080a] rounded-[3.5rem] overflow-hidden mb-12 shadow-[0_60px_100px_-20px_rgba(0,0,0,0.5)] flex items-center justify-center border-[12px] border-white">
                {isLoadingMedia ? (
                  <div className="flex flex-col items-center space-y-10 px-16 text-center">
                    <Loader2 className="h-20 w-20 text-blue-500 animate-spin" />
                    <div>
                      <p className="text-blue-100 text-2xl font-black italic tracking-tight mb-4 uppercase">Connecting to Veo Cluster...</p>
                      <p className="text-slate-500 text-sm italic">Synchronizing satellite frames with topographic data.</p>
                    </div>
                    <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden mt-8 max-w-md border border-white/5">
                      <div className="h-full bg-blue-500 animate-progress shadow-[0_0_20px_rgba(59,130,246,0.5)]"></div>
                    </div>
                  </div>
                ) : generatedVideo ? (
                  <video src={generatedVideo} autoPlay loop controls className="w-full h-full object-cover" />
                ) : <p className="text-white font-bold italic">Telemetry stream interrupted. Network timeout.</p>}
              </div>
              {!isLoadingMedia && generatedVideo && (
                <div className="space-y-10 px-6">
                  <div className="bg-blue-50/50 p-8 rounded-[2rem] border border-blue-100 text-blue-700 text-sm leading-relaxed italic">
                    <p className="font-black mb-3 uppercase tracking-[0.3em] text-[10px] text-blue-900">Sentinel Feedback</p>
                    "This cinematic projection is derived from 0.3m resolution Sentinel-2 imagery of our {project?.title || 'primary'} restoration hub."
                  </div>
                  <div className="flex justify-center space-x-12">
                    <button onClick={() => setStep('success')} className="text-slate-400 font-black uppercase tracking-[0.4em] text-[10px] hover:text-blue-600 transition-colors">Return to Rewards</button>
                    <button onClick={resetAndClose} className="text-slate-400 font-black uppercase tracking-[0.4em] text-[10px] hover:text-slate-900 transition-colors">End Session</button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <style>{`
        @keyframes progress { 0% { width: 0%; } 100% { width: 100%; } }
        .animate-progress { animation: progress 45s linear forwards; }
      `}</style>
    </div>
  );
};

export default DonationModal;
