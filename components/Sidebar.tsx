import React from 'react';
import { AppView } from '../types';

interface SidebarProps {
  currentView: AppView;
  onChangeView: (view: AppView) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
}

const NavItem = ({ 
  view, 
  label, 
  icon, 
  isActive, 
  onClick 
}: { 
  view: AppView; 
  label: string; 
  icon: React.ReactNode; 
  isActive: boolean; 
  onClick: () => void; 
}) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-6 py-4 transition-all duration-200 border-r-2 mb-1 ${
      isActive 
        ? 'bg-gradient-to-r from-neon-blue/10 to-transparent border-neon-blue text-white' 
        : 'border-transparent text-gray-500 hover:text-white hover:bg-white/5'
    }`}
  >
    <span className={`transition-colors ${isActive ? 'text-neon-blue shadow-[0_0_10px_rgba(0,243,255,0.5)] rounded-full p-1' : ''}`}>{icon}</span>
    <span className={`font-sans font-bold tracking-wide text-sm uppercase ${isActive ? 'text-white' : ''}`}>{label}</span>
  </button>
);

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView, isOpen, toggleSidebar }) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/80 z-40 md:hidden backdrop-blur-sm"
          onClick={toggleSidebar}
        />
      )}

      <aside className={`fixed top-0 left-0 h-full w-72 bg-dark-900 border-r border-white/5 z-50 transform transition-transform duration-300 md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-24 flex items-center px-6 border-b border-white/5 bg-dark-900">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center shadow-[0_0_15px_rgba(188,19,254,0.4)]">
                <span className="font-display font-bold text-xl text-white">TN</span>
             </div>
             <div>
               <h1 className="font-display font-bold text-lg tracking-wider text-white leading-tight">
                 TN RULER <span className="text-neon-blue">AI</span>
               </h1>
               <div className="text-[10px] text-gray-500 font-mono tracking-widest">CREATOR STUDIO</div>
             </div>
          </div>
        </div>

        <nav className="mt-8 flex flex-col">
          <NavItem 
            view={AppView.DASHBOARD}
            label="Dashboard"
            isActive={currentView === AppView.DASHBOARD}
            onClick={() => { onChangeView(AppView.DASHBOARD); toggleSidebar(); }}
            icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>}
          />
          <NavItem 
            view={AppView.LOGO_GENERATOR}
            label="Logo Maker"
            isActive={currentView === AppView.LOGO_GENERATOR}
            onClick={() => { onChangeView(AppView.LOGO_GENERATOR); toggleSidebar(); }}
            icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>}
          />
          <NavItem 
            view={AppView.THUMBNAIL_GENERATOR}
            label="Thumbnails"
            isActive={currentView === AppView.THUMBNAIL_GENERATOR}
            onClick={() => { onChangeView(AppView.THUMBNAIL_GENERATOR); toggleSidebar(); }}
            icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line><line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line><line x1="17" y1="7" x2="22" y2="7"></line></svg>}
          />
          <NavItem 
            view={AppView.TIPS_GUIDE}
            label="Free Fire Tips"
            isActive={currentView === AppView.TIPS_GUIDE}
            onClick={() => { onChangeView(AppView.TIPS_GUIDE); toggleSidebar(); }}
            icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><line x1="10" y1="9" x2="8" y2="9"></line></svg>}
          />
          <NavItem 
            view={AppView.TECH_SUPPORT}
            label="Tech Support"
            isActive={currentView === AppView.TECH_SUPPORT}
            onClick={() => { onChangeView(AppView.TECH_SUPPORT); toggleSidebar(); }}
            icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>}
          />
        </nav>

        <div className="absolute bottom-0 w-full p-6 border-t border-white/5 bg-dark-900">
          <div className="flex items-center gap-3 text-gray-500 text-xs font-mono">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            SYSTEM OPERATIONAL
          </div>
        </div>
      </aside>
    </>
  );
};