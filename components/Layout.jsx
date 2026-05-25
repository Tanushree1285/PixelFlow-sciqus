'use client';

import { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import DashboardPage from './pages/DashboardPage';
import AnalyticsPage from './pages/AnalyticsPage';
import SettingsPage from './pages/SettingsPage';
import HelpPage from './pages/HelpPage';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');

  const renderContent = () => {
    switch (activePage) {
      case 'dashboard': return <DashboardPage />;
      case 'analytics': return <AnalyticsPage />;
      case 'settings': return <SettingsPage />;
      case 'help': return <HelpPage />;
      default: return <DashboardPage />;
    }
  };

  return (
    <div className="bg-stone-50 text-stone-800 min-h-screen">
      <Header onMenuClick={() => setSidebarOpen(true)} />

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        isMobile={true}
        activePage={activePage}
        onPageChange={setActivePage}
      />
      <Sidebar
        isMobile={false}
        activePage={activePage}
        onPageChange={setActivePage}
      />

      {/* Main Content Area */}
      <main className="pt-[72px] lg:ml-60 px-4 sm:px-6 pb-10 lg:pb-14">
        <div className="max-w-7xl mx-auto pt-6">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
