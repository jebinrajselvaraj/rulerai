import React, { useState, useEffect } from 'react';
import { AppView, DashboardStat } from '../types';
import { DashboardLoader } from './ui/Loader';
import { Skeleton } from './ui/Skeleton';

interface DashboardProps {
  onViewChange: (view: AppView) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onViewChange }) => {
  const [isLoading, setIsLoading] = useState(true);

  if (isLoading) {
    return <DashboardLoader onComplete={() => setIsLoading(false)} />;
  }

  const stats: DashboardStat[] = [
    {
      label: 'Design Credits',
      value: 'UNLIMITED',
      trend: 'PRO PLAN',
      icon: <svg className="w-5 h-5 text-neon-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
    },
    {
      label: 'Generated Assets',
      value: '124',
      trend: '+12 this week',
      icon: <svg className="w-5 h-5 text-neon-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
    },
    {
      label: 'Rank Status',
      value: 'HEROIC',
      trend: 'Top 5%',
      icon: <svg className="w-5 h-5 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
    }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-4xl font-display font-bold text-white mb-2">
            COMMAND CENTER
          </h1>
          <p className="text-gray-400">Welcome back, Ruler. Systems operational.</p>
        </div>
        <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-4 py-2 rounded-lg font-mono text-xs flex items-center gap-2 transition-colors">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          SERVER STATUS: ONLINE
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-dark-800 border border-white/5 p-6 rounded-xl hover:border-white/10 transition-colors relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
              {React.isValidElement(stat.icon) && React.cloneElement(stat.icon as React.ReactElement<any>, { className: "w-24 h-24" })}
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2 text-gray-400 font-mono text-xs uppercase tracking-wider">
                {stat.icon}
                {stat.label}
              </div>
              <div className="text-3xl font-display font-bold text-white mb-1">{stat.value}</div>
              <div className="text-neon-blue text-xs font-bold">{stat.trend}</div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-display font-bold text-white pt-4">QUICK LAUNCH</h2>
      
      {/* Quick Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div 
          onClick={() => onViewChange(AppView.LOGO_GENERATOR)}
          className="group cursor-pointer bg-dark-800 border border-white/10 hover:border-neon-blue p-8 rounded-2xl transition-all hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(0,243,255,0.1)] relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="w-14 h-14 bg-neon-blue/10 rounded-xl flex items-center justify-center text-neon-blue mb-6 group-hover:bg-neon-blue group-hover:text-dark-900 transition-colors relative z-10">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>
          </div>
          <h3 className="text-xl font-bold text-white mb-2 relative z-10">Logo Maker</h3>
          <p className="text-gray-400 text-sm relative z-10">Generate 4 unique mascot concepts & prompts.</p>
        </div>

        <div 
          onClick={() => onViewChange(AppView.THUMBNAIL_GENERATOR)}
          className="group cursor-pointer bg-dark-800 border border-white/10 hover:border-neon-purple p-8 rounded-2xl transition-all hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(188,19,254,0.1)] relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="w-14 h-14 bg-neon-purple/10 rounded-xl flex items-center justify-center text-neon-purple mb-6 group-hover:bg-neon-purple group-hover:text-white transition-colors relative z-10">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line></svg>
          </div>
          <h3 className="text-xl font-bold text-white mb-2 relative z-10">Thumbnail Lab</h3>
          <p className="text-gray-400 text-sm relative z-10">Viral YT thumbnails with 16:9 cinematic render.</p>
        </div>

        <div 
          onClick={() => onViewChange(AppView.TIPS_GUIDE)}
          className="group cursor-pointer bg-dark-800 border border-white/10 hover:border-yellow-500 p-8 rounded-2xl transition-all hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(234,179,8,0.1)] relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="w-14 h-14 bg-yellow-500/10 rounded-xl flex items-center justify-center text-yellow-500 mb-6 group-hover:bg-yellow-500 group-hover:text-dark-900 transition-colors relative z-10">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
          </div>
          <h3 className="text-xl font-bold text-white mb-2 relative z-10">Free Fire Guide</h3>
          <p className="text-gray-400 text-sm relative z-10">Sensitivity & device-specific pro tips.</p>
        </div>

        <div 
          onClick={() => onViewChange(AppView.TECH_SUPPORT)}
          className="group cursor-pointer bg-dark-800 border border-white/10 hover:border-green-500 p-8 rounded-2xl transition-all hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,197,94,0.1)] relative overflow-hidden"
        >
           <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="w-14 h-14 bg-green-500/10 rounded-xl flex items-center justify-center text-green-500 mb-6 group-hover:bg-green-500 group-hover:text-dark-900 transition-colors relative z-10">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
          </div>
          <h3 className="text-xl font-bold text-white mb-2 relative z-10">Tech Support</h3>
          <p className="text-gray-400 text-sm relative z-10">Instant help for lag, hardware, and bugs.</p>
        </div>
      </div>

      {/* Tutorial / Help Section */}
      <div className="bg-dark-800 border border-white/5 rounded-xl p-8 mt-8">
         <h2 className="text-xl font-display font-bold text-white mb-4 flex items-center gap-3">
           <span className="w-1.5 h-6 bg-neon-blue rounded-full"></span>
           HOW TO USE TN RULER
         </h2>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
             <div className="space-y-2">
                <div className="text-neon-blue font-bold">01. SELECT TOOL</div>
                <p className="text-gray-400">Choose Logo Maker, Thumbnail Lab, or other tools from the sidebar.</p>
             </div>
             <div className="space-y-2">
                <div className="text-neon-purple font-bold">02. INPUT DETAILS</div>
                <p className="text-gray-400">Enter your team name, video title, or device model.</p>
             </div>
             <div className="space-y-2">
                <div className="text-neon-green font-bold">03. GET IDEAS</div>
                <p className="text-gray-400">AI will generate 4 unique concepts and prompts first.</p>
             </div>
             <div className="space-y-2">
                <div className="text-neon-pink font-bold">04. GENERATE ART</div>
                <p className="text-gray-400">Pick your favorite concept to render high-quality images.</p>
             </div>
         </div>
      </div>
    </div>
  );
};