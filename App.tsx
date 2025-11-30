import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { LogoGenerator } from './components/LogoGenerator';
import { ThumbnailGenerator } from './components/ThumbnailGenerator';
import { TipsGenerator } from './components/TipsGenerator';
import { TechSupport } from './components/TechSupport';
import { Dashboard } from './components/Dashboard';
import { AppView } from './types';

function App() {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case AppView.LOGO_GENERATOR:
        return <LogoGenerator />;
      case AppView.THUMBNAIL_GENERATOR:
        return <ThumbnailGenerator />;
      case AppView.TIPS_GUIDE:
        return <TipsGenerator />;
      case AppView.TECH_SUPPORT:
        return <TechSupport />;
      default:
        return <Dashboard onViewChange={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 text-white font-sans selection:bg-neon-blue selection:text-dark-900 overflow-x-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-purple/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-blue/5 rounded-full blur-[120px]"></div>
      </div>

      <Sidebar 
        currentView={currentView} 
        onChangeView={setCurrentView} 
        isOpen={sidebarOpen}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className={`transition-all duration-300 md:ml-72 relative z-10`}>
        {/* Mobile Header */}
        <div className="md:hidden h-16 flex items-center justify-between px-6 border-b border-white/10 bg-dark-900/90 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-lg text-white">TN RULER</span>
          </div>
          <button onClick={() => setSidebarOpen(true)} className="text-white hover:text-neon-blue transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
        </div>

        <main className="p-6 md:p-10 min-h-screen max-w-7xl mx-auto">
          {renderView()}
        </main>
      </div>
    </div>
  );
}

export default App;