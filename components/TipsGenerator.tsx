import React, { useState } from 'react';
import { generateGamingTips } from '../services/geminiService';
import { Button } from './Button';

export const TipsGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [device, setDevice] = useState('');
  const [sensitivity, setSensitivity] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetTips = async () => {
    if (!topic) return;
    setLoading(true);
    setResult(null);
    try {
      const tips = await generateGamingTips(topic, device || 'Not specified', sensitivity || 'Standard');
      setResult(tips);
    } catch (err) {
      setResult("Error retrieving tactical data from TN Ruler.");
    } finally {
      setLoading(false);
    }
  };

  const presetTopics = [
    "Best Gloo Wall Tricks",
    "Rank Push Strategy",
    "Drag Headshot Trick",
    "Clash Squad Tactics",
    "Zone Survival Guide"
  ];

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-140px)] flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6 flex-shrink-0 border-b border-white/5 pb-4">
        <h2 className="text-3xl font-display font-bold text-white mb-2">FREE FIRE GUIDE</h2>
        <p className="text-gray-400">Tactical advice customized for your hardware.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 flex-grow overflow-hidden">
        {/* Input Section */}
        <div className="md:col-span-4 space-y-4 overflow-y-auto pr-2">
           <div className="bg-dark-800 p-6 rounded-2xl border border-white/5 space-y-4 shadow-xl">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Your Device Name</label>
                <input
                  type="text"
                  value={device}
                  onChange={(e) => setDevice(e.target.value)}
                  placeholder="e.g. iPhone 11, Redmi Note 10"
                  className="w-full bg-dark-900 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-yellow-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Current Sensitivity</label>
                <input
                  type="text"
                  value={sensitivity}
                  onChange={(e) => setSensitivity(e.target.value)}
                  placeholder="e.g. Gen: 100, Red Dot: 85..."
                  className="w-full bg-dark-900 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-yellow-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Question / Topic</label>
                <textarea
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="How to improve headshot rate?"
                  className="w-full bg-dark-900 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-yellow-500 h-24 resize-none transition-colors"
                />
              </div>
              
              <Button onClick={handleGetTips} isLoading={loading} className="w-full" variant="primary">
                Get TN Ruler Advice
              </Button>
           </div>

           <div className="space-y-2">
             <p className="text-xs text-gray-500 uppercase font-bold tracking-widest pl-2">Trending Topics</p>
             {presetTopics.map(t => (
               <button
                 key={t}
                 onClick={() => setTopic(t)}
                 className="w-full text-left p-3 rounded-lg bg-dark-800 border border-white/5 hover:border-yellow-500/50 hover:text-yellow-500 transition-all text-sm text-gray-300 flex justify-between group"
               >
                 {t}
                 <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
               </button>
             ))}
           </div>
        </div>

        {/* Output Section */}
        <div className="md:col-span-8 bg-dark-800 border border-white/5 rounded-2xl p-8 overflow-y-auto relative custom-scrollbar shadow-xl">
           {loading ? (
             <div className="absolute inset-0 flex items-center justify-center bg-dark-800/90 z-10">
               <div className="flex flex-col items-center gap-4">
                 <div className="w-12 h-12 border-4 border-yellow-500 border-b-transparent rounded-full animate-spin"></div>
                 <div className="font-mono text-yellow-500 text-sm animate-pulse tracking-widest">ANALYZING DEVICE SPECS...</div>
               </div>
             </div>
           ) : null}

           {result ? (
             <div className="prose prose-invert max-w-none">
               <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                 <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center text-yellow-500">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                 </div>
                 <div>
                   <h3 className="text-xl font-bold text-white m-0">STRATEGY DEPLOYED</h3>
                   <span className="text-xs text-gray-500 uppercase font-bold">Target Device: {device || 'GENERIC'}</span>
                 </div>
               </div>
               <div className="whitespace-pre-wrap font-sans text-gray-300 leading-relaxed text-lg">
                 {result}
               </div>
             </div>
           ) : (
             <div className="h-full flex flex-col items-center justify-center text-gray-600 opacity-30">
               <svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" className="mb-4"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
               <p className="uppercase tracking-widest font-bold">Awaiting Input Data</p>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};