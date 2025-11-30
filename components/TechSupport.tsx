import React, { useState, useRef, useEffect } from 'react';
import { sendTechMessageStream } from '../services/geminiService';
import { ChatMessage } from '../types';

export const TechSupport: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Hey! I'm TN Ruler AI. Got a laggy PC, need upgrade advice, or confused by settings? Ask me anything, I'll keep it simple!",
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const modelMsgId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, {
      id: modelMsgId,
      role: 'model',
      text: '', // Start empty
      timestamp: Date.now()
    }]);

    try {
      let accumulatedText = "";
      const stream = sendTechMessageStream(userMsg.text);
      
      for await (const chunk of stream) {
        accumulatedText += chunk;
        setMessages(prev => prev.map(msg => 
          msg.id === modelMsgId ? { ...msg, text: accumulatedText } : msg
        ));
      }
    } catch (error) {
      // Error handling handled in stream
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col bg-dark-800 border border-white/5 rounded-2xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-dark-900/50 p-6 border-b border-white/5 flex items-center justify-between backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]"></div>
          <div>
            <h2 className="font-display font-bold text-white tracking-wider text-lg">TECH SUPPORT</h2>
            <p className="text-xs text-gray-500 font-mono">TN RULER AI • ONLINE</p>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-grow overflow-y-auto p-6 space-y-6 custom-scrollbar bg-dark-800">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-[80%] rounded-2xl p-5 ${
                msg.role === 'user' 
                  ? 'bg-neon-blue/10 border border-neon-blue/20 text-white rounded-tr-none' 
                  : 'bg-dark-900 border border-white/5 text-gray-200 rounded-tl-none'
              }`}
            >
              {msg.role === 'model' && (
                <div className="text-neon-blue text-xs font-bold mb-2 uppercase tracking-widest flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-neon-blue rounded-full"></div>
                  TN Ruler AI
                </div>
              )}
              <div className="whitespace-pre-wrap leading-relaxed text-sm md:text-base">
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        {isTyping && messages[messages.length - 1]?.text === '' && (
          <div className="flex justify-start">
            <div className="bg-dark-900 border border-white/5 text-gray-200 rounded-2xl rounded-tl-none p-5 flex gap-2 items-center">
               <span className="text-xs text-gray-500 font-mono mr-2">TYPING</span>
              <span className="w-1.5 h-1.5 bg-neon-blue rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-neon-blue rounded-full animate-bounce delay-100"></span>
              <span className="w-1.5 h-1.5 bg-neon-blue rounded-full animate-bounce delay-200"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-dark-900/50 border-t border-white/5">
        <form onSubmit={handleSubmit} className="flex gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about lag, builds, or errors..."
            className="flex-grow bg-dark-900 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neon-blue transition-colors font-medium placeholder:text-gray-600"
          />
          <button 
            type="submit"
            disabled={!input.trim() || isTyping}
            className="bg-neon-blue text-dark-900 font-bold uppercase px-8 py-4 rounded-xl hover:bg-white transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-[0_0_15px_rgba(0,243,255,0.2)]"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};