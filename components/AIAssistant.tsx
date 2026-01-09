
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Loader2, MapPin, ExternalLink, Mic, MicOff, PhoneOff, PhoneIncoming, Sparkles, Newspaper, ShieldCheck, Fingerprint } from 'lucide-react';
import { getGeminiAssistantResponse, decode, decodeAudioData, encode, getDailyEcoBriefing } from '../services/geminiService';
import { GoogleGenAI, Modality } from '@google/genai';
import { ChatMessage } from '../types';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'chat' | 'voice' | 'briefing'>('chat');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<(ChatMessage & { grounding?: any[] })[]>([
    { role: 'model', text: 'Biometric link established. I am Gaia Intelligence. Awaiting mission parameters.' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | undefined>();
  const [briefing, setBriefing] = useState('Syncing planetary data...');
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const liveSessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setLocation({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
      }, () => console.log("Location access denied"));
    }
    return () => stopVoiceCall();
  }, []);

  useEffect(() => {
    if (mode === 'briefing' && briefing === 'Syncing planetary data...') {
      getDailyEcoBriefing().then(setBriefing);
    }
  }, [mode]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);
    const { text, groundingChunks } = await getGeminiAssistantResponse(userMessage, location);
    setMessages(prev => [...prev, { role: 'model', text, grounding: groundingChunks }]);
    setIsLoading(false);
  };

  const startVoiceCall = async () => {
    try {
      setMode('voice');
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = outputCtx;
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            const source = inputCtx.createMediaStreamSource(stream);
            const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const int16 = new Int16Array(inputData.length);
              for (let i = 0; i < inputData.length; i++) int16[i] = inputData[i] * 32768;
              sessionPromise.then(session => {
                session.sendRealtimeInput({ media: { data: encode(new Uint8Array(int16.buffer)), mimeType: 'audio/pcm;rate=16000' } });
              });
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputCtx.destination);
          },
          onmessage: async (msg) => {
            const audioData = msg.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (audioData && audioContextRef.current) {
              const ctx = audioContextRef.current;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              const buffer = await decodeAudioData(decode(audioData), ctx, 24000, 1);
              const node = ctx.createBufferSource();
              node.buffer = buffer;
              node.connect(ctx.destination);
              node.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buffer.duration;
              sourcesRef.current.add(node);
              node.onended = () => sourcesRef.current.delete(node);
            }
          },
          onclose: () => setMode('chat'),
          onerror: (e) => console.error(e)
        },
        config: {
          responseModalities: [Modality.AUDIO],
          systemInstruction: "You are Gaia, the EcoHeart Intelligence. You are speaking to a Network Guardian. Be technical, visionary, and concise."
        }
      });
      liveSessionRef.current = await sessionPromise;
    } catch (e) {
      setMode('chat');
    }
  };

  const stopVoiceCall = () => {
    setMode('chat');
    if (liveSessionRef.current) {
      liveSessionRef.current.close();
      liveSessionRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
  };

  return (
    <div className="fixed bottom-12 right-12 z-[100] flex flex-col items-end space-y-8">
      {isOpen && (
        <div className="w-[400px] sm:w-[550px] h-[750px] bg-[#0a0f12]/95 rounded-[5rem] shadow-[0_50px_100px_rgba(0,0,0,0.8)] border border-white/10 flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 duration-700 backdrop-blur-3xl ring-1 ring-emerald-500/20">
          
          {/* Header */}
          <div className="bg-[#10b981] p-10 flex items-center justify-between text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10"><Fingerprint className="h-24 w-24" /></div>
            <div className="flex items-center space-x-6 relative z-10">
              <div className="w-16 h-16 bg-white/20 rounded-3xl flex items-center justify-center backdrop-blur-2xl shadow-inner group">
                {mode === 'voice' ? <Mic className="h-10 w-10 animate-pulse" /> : <ShieldCheck className="h-10 w-10" />}
              </div>
              <div>
                <h3 className="font-black text-2xl tracking-tighter uppercase italic leading-none">Gaia Core</h3>
                <div className="flex items-center space-x-2 mt-2">
                   <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                   <p className="text-[9px] font-black tracking-[0.4em] uppercase opacity-70">Uplink: Verified</p>
                </div>
              </div>
            </div>
            <div className="flex space-x-4 relative z-10">
              <button onClick={() => setMode(mode === 'briefing' ? 'chat' : 'briefing')} className={`p-4 rounded-2xl transition-all ${mode === 'briefing' ? 'bg-white text-emerald-600' : 'bg-white/10 text-white'}`}><Newspaper className="h-6 w-6" /></button>
              <button onClick={() => setIsOpen(false)} className="p-4 hover:bg-white/20 rounded-2xl transition-all active:scale-90"><X className="h-8 w-8" /></button>
            </div>
          </div>

          <div className="flex-grow flex flex-col overflow-hidden">
            {mode === 'chat' && (
              <>
                <div className="flex-grow overflow-y-auto p-10 space-y-10 custom-scrollbar">
                  {messages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] ${m.role === 'user' ? 'bg-emerald-600' : 'bg-white/5 border border-white/10'} p-8 rounded-[3rem] shadow-2xl relative group`}>
                        <p className={`text-lg leading-relaxed italic ${m.role === 'user' ? 'text-white font-bold' : 'text-slate-200 font-light'}`}>{m.text}</p>
                        {m.grounding?.map((chunk, j) => chunk.maps && (
                          <a key={j} href={chunk.maps.uri} target="_blank" className="mt-6 flex items-center justify-between bg-black/40 p-5 rounded-2xl border border-emerald-500/20 group/link hover:border-emerald-500 transition-all">
                            <div className="flex items-center space-x-4">
                              <MapPin className="h-5 w-5 text-emerald-400" />
                              <span className="text-[10px] font-black uppercase text-white tracking-widest">{chunk.maps.title}</span>
                            </div>
                            <ExternalLink className="h-4 w-4 text-emerald-400 group-hover/link:translate-x-1 transition-transform" />
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                  {isLoading && <div className="flex justify-center"><Loader2 className="h-10 w-10 text-emerald-500 animate-spin" /></div>}
                  <div ref={messagesEndRef} />
                </div>
                
                <div className="p-10 bg-black/20 border-t border-white/5">
                  <div className="flex items-center space-x-5 bg-white/5 p-4 rounded-[2.5rem] border border-white/10 focus-within:ring-2 ring-emerald-500/30 transition-all shadow-inner">
                    <input 
                      type="text" value={input} 
                      onChange={(e) => setInput(e.target.value)} 
                      onKeyPress={(e) => e.key === 'Enter' && handleSend()} 
                      placeholder="Access Hub Telemetry..." 
                      className="flex-grow bg-transparent border-none px-6 py-4 text-white outline-none placeholder:text-slate-600 font-bold italic text-xl" 
                    />
                    <button onClick={handleSend} className="bg-emerald-600 text-white p-5 rounded-[1.5rem] hover:bg-emerald-700 transition-all shadow-2xl active:scale-95"><Send className="h-7 w-7" /></button>
                  </div>
                  <button onClick={startVoiceCall} className="w-full mt-6 flex items-center justify-center space-x-4 text-emerald-400 text-[10px] font-black uppercase tracking-[0.5em] hover:text-white transition-all group">
                    <Mic className="h-4 w-4 group-hover:scale-125 transition-transform" />
                    <span>Initiate Voice Protocol</span>
                  </button>
                </div>
              </>
            )}

            {mode === 'voice' && (
              <div className="flex-grow flex flex-col items-center justify-center p-16 text-center bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.1),transparent)]">
                <div className="relative mb-24">
                  <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-10 scale-[2.5]"></div>
                  <div className="relative w-56 h-56 bg-emerald-600 rounded-full flex items-center justify-center shadow-[0_0_120px_rgba(16,185,129,0.4)] border-8 border-emerald-500/20">
                    <Mic className="h-24 w-24 text-white" />
                  </div>
                </div>
                <h4 className="text-4xl font-black italic mb-6 tracking-tight">Audio Uplink: Secure</h4>
                <p className="text-slate-500 text-xl font-light italic max-w-sm mb-20">Network Guardian, speak now. Telemetry buffers are synchronized with Amazon Hub.</p>
                <button onClick={stopVoiceCall} className="w-full py-8 bg-red-600 text-white rounded-[2.5rem] font-black text-2xl shadow-3xl hover:bg-red-700 transition-all flex items-center justify-center space-x-5 active:scale-95 italic">
                  <PhoneOff className="h-8 w-8" />
                  <span>Terminate Link</span>
                </button>
              </div>
            )}
            
            {mode === 'briefing' && (
               <div className="flex-grow p-16 bg-[#05080a] overflow-y-auto">
                  <div className="flex items-center space-x-5 mb-16">
                     <Sparkles className="h-10 w-10 text-amber-500" />
                     <h4 className="text-4xl font-black italic text-white tracking-tighter">Planetary Intel</h4>
                  </div>
                  <div className="space-y-12 text-slate-300 text-2xl leading-relaxed italic font-light">
                     {briefing.split('\n').map((line, i) => line && (
                       <div key={i} className="p-8 bg-white/5 rounded-3xl border border-white/5 hover:border-emerald-500/20 transition-all">
                          {line.replace(/^\*+/, '')}
                       </div>
                     ))}
                  </div>
                  <button onClick={() => setMode('chat')} className="w-full mt-16 py-8 bg-white text-black rounded-[2.5rem] font-black text-xl uppercase tracking-widest italic shadow-3xl">Return to Terminal</button>
               </div>
            )}
          </div>
        </div>
      )}
      
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)} 
          className="w-28 h-28 bg-emerald-600 text-white rounded-[3rem] flex items-center justify-center shadow-[0_40px_80px_rgba(16,185,129,0.4)] hover:bg-emerald-700 transition-all hover:scale-110 active:scale-90 group relative ring-4 ring-white/5 overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <MessageSquare className="h-12 w-12 group-hover:scale-0 transition-transform duration-500" />
          <Fingerprint className="absolute h-12 w-12 scale-0 group-hover:scale-100 transition-transform duration-500 animate-pulse" />
          <div className="absolute -top-3 -right-3 w-10 h-10 bg-red-500 rounded-full border-4 border-[#05080a] flex items-center justify-center text-[10px] font-black shadow-lg">9+</div>
        </button>
      )}
    </div>
  );
};

export default AIAssistant;
