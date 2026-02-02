
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import DashboardOverview from './components/DashboardOverview';
import PatientRecords from './components/PatientRecords';
import AIAssistant from './components/AIAssistant';
import PharmacyModule from './components/PharmacyModule';
import { 
  Bell, 
  Search, 
  Settings, 
  User,
  Calendar as CalendarIcon
} from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'patients':
        return <PatientRecords />;
      case 'ai-assistant':
        return <AIAssistant />;
      case 'pharmacy':
        return <PharmacyModule />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 py-20">
            <Settings size={64} className="mb-4 opacity-20" />
            <h2 className="text-2xl font-bold">Module Under Construction</h2>
            <p>The {activeTab} feature is currently being developed for our next release.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b px-8 flex items-center justify-between sticky top-0 z-10 shrink-0">
          <div className="flex items-center gap-8">
             <div className="text-sm font-medium text-slate-400 flex items-center gap-2">
                <CalendarIcon size={16} />
                {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
             </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all">
              <Search size={20} />
            </button>
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full relative transition-all">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-3 cursor-pointer hover:bg-slate-50 p-1.5 pr-3 rounded-xl transition-all">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                <User size={18} />
              </div>
              <div className="text-sm">
                <div className="font-bold text-slate-800">Admin User</div>
                <div className="text-xs text-slate-500">Administrator</div>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 overflow-y-auto p-8 bg-slate-50">
          <div className="max-w-[1400px] mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
