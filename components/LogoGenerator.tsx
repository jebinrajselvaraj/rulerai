import React, { useState } from 'react';
import { generateImage, generateDesignIdeas } from '../services/geminiService';
import { Button } from './Button';
import { DesignIdea } from '../types';
import { Skeleton } from './ui/Skeleton';

export const LogoGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [ideas, setIdeas] = useState<DesignIdea[]>([]);
  const [selectedIdea, setSelectedIdea] = useState<DesignIdea | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [generatingImg, setGeneratingImg] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateIdeas = async () => {
    if (!prompt) return;
    setLoading(true);
    setError(null);
    setIdeas([]);
    setImage(null);
    setSelectedIdea(null);
    try {
      const results = await generateDesignIdeas(prompt, 'logo');
      if (results && results.length > 0) {
        setIdeas(results);
      } else {
        setError("Could not generate ideas. Try a different topic.");
      }
    } catch (err) {
      setError("Failed to generate logo concepts. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateImage = async (idea: DesignIdea) => {
    setSelectedIdea(idea);
    setGeneratingImg(true);
    setError(null);
    setImage(null);
    try {
      const result = await generateImage(idea.imagePrompt, '1:1');
      setImage(result);
    } catch (err) {
      setError("Failed to render final image.");
    } finally {
      setGeneratingImg(false);
    }
  };

  const reset = () => {
    setIdeas([]);
    setImage(null);
    setPrompt('');
  };

  return (
    <div className="max-w-6xl mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8 border-b border-white/5 pb-6">
        <h2 className="text-3xl font-display font-bold text-white mb-2">LOGO MAKER</h2>
        <p className="text-gray-400">Generate 4 unique mascot ideas, then render the best one.</p>
      </div>

      {ideas.length === 0 && !loading && (
        <div className="max-w-xl mx-auto bg-dark-800 border border-white/10 p-8 rounded-2xl text-center space-y-6 shadow-2xl">
          <div>
            <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider text-left">Team Name / Concept</label>
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Cyber Wolves, Red Phantom..."
              className="w-full bg-dark-900 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-neon-blue transition-colors text-lg font-bold placeholder:font-normal placeholder:text-gray-600"
            />
          </div>
          <Button 
            onClick={handleGenerateIdeas} 
            disabled={!prompt} 
            isLoading={loading}
            className="w-full"
            icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"></path><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path></svg>}
          >
            Get Design Ideas
          </Button>
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <Skeleton className="h-64 rounded-xl" />
           <Skeleton className="h-64 rounded-xl" />
           <Skeleton className="h-64 rounded-xl" />
           <Skeleton className="h-64 rounded-xl" />
        </div>
      )}

      {ideas.length > 0 && !image && !generatingImg && (
        <div className="space-y-6">
           <div className="flex justify-between items-center">
             <h3 className="text-xl text-white font-bold font-display">Select a Concept:</h3>
             <button onClick={reset} className="text-sm text-gray-500 hover:text-white uppercase font-bold tracking-wider">Restart</button>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {ideas.map((idea, idx) => (
               <div key={idx} className="bg-dark-800 border border-white/5 p-6 rounded-2xl hover:border-neon-blue transition-all group relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-4 text-gray-600 font-display text-4xl opacity-10 font-bold">0{idx+1}</div>
                 <h4 className="text-lg font-bold text-neon-blue mb-2">{idea.title}</h4>
                 <p className="text-gray-300 text-sm mb-4 leading-relaxed">{idea.description}</p>
                 <div className="bg-dark-900 p-3 rounded-lg text-xs text-gray-500 font-mono mb-4 border border-white/5">
                   <span className="text-neon-blue/50">PROMPT:</span> {idea.imagePrompt}
                 </div>
                 <Button onClick={() => handleGenerateImage(idea)} className="w-full" variant="secondary">
                   Generate Art
                 </Button>
               </div>
             ))}
           </div>
        </div>
      )}

      {generatingImg && (
         <div className="max-w-2xl mx-auto text-center py-20">
           <div className="relative w-24 h-24 mx-auto mb-8">
             <div className="absolute inset-0 border-4 border-neon-blue/20 rounded-full"></div>
             <div className="absolute inset-0 border-4 border-t-neon-blue border-transparent rounded-full animate-spin"></div>
           </div>
           <h3 className="text-2xl font-display font-bold text-white mb-2 animate-pulse">RENDERING FINAL LOGO</h3>
           <p className="text-gray-400 font-mono text-sm">Applying neon shaders and geometry...</p>
         </div>
      )}

      {image && selectedIdea && (
        <div className="max-w-4xl mx-auto">
          <button onClick={() => setImage(null)} className="mb-6 text-gray-400 hover:text-white flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
            Back to Ideas
          </button>
          
          <div className="bg-dark-800 border border-white/10 p-2 rounded-2xl shadow-2xl">
             <div className="relative group w-full aspect-square bg-black rounded-xl overflow-hidden">
                <img src={image} alt="Generated Logo" className="w-full h-full object-contain" />
                <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                  <a 
                    href={image} 
                    download={`tn-ruler-logo-${Date.now()}.png`}
                    className="bg-white text-dark-900 px-8 py-4 rounded-xl font-bold hover:scale-105 transition-transform flex items-center gap-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                    DOWNLOAD PNG
                  </a>
                </div>
             </div>
             <div className="p-8">
                <h3 className="text-3xl font-display font-bold text-white mb-2">{selectedIdea.title}</h3>
                <p className="text-gray-400 mb-6">{selectedIdea.description}</p>
                <div className="bg-dark-900 p-4 rounded-xl border border-white/5">
                   <p className="text-xs text-gray-500 uppercase font-bold mb-2 tracking-widest">Master Prompt</p>
                   <p className="text-neon-blue font-mono text-sm leading-relaxed select-all">{selectedIdea.imagePrompt}</p>
                </div>
             </div>
          </div>
        </div>
      )}
      
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-red-500 text-center mt-8">
          {error}
        </div>
      )}
    </div>
  );
};