import React, { useState } from 'react';
import { View } from './types';
import { BottomNav } from './components/BottomNav';
import { Dashboard } from './components/Dashboard';
import { ChatBot } from './components/ChatBot';
import { InventoryManager } from './components/InventoryManager';
import { Support } from './components/Support';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);

  const renderView = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <Dashboard />;
      case View.CHAT:
        return <ChatBot />;
      case View.INVENTORY:
        return <InventoryManager />;
      case View.SUPPORT:
        return <Support />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="max-w-md mx-auto h-screen bg-gray-50 shadow-2xl relative overflow-hidden flex flex-col">
      {/* 
        We use a max-w-md container to simulate a mobile app view on desktop screens.
        On real mobile devices, this will take full width.
      */}
      
      <main className="flex-1 overflow-y-auto no-scrollbar scroll-smooth">
        {renderView()}
      </main>

      <BottomNav currentView={currentView} onNavigate={setCurrentView} />
    </div>
  );
};

export default App;
