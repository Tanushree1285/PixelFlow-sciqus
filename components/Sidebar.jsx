'use client';

import { LayoutDashboard, BarChart3, Settings, HelpCircle, X } from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'help', label: 'Help', icon: HelpCircle },
];

function NavList({ activePage, onPageChange, onClose }) {
  return (
    <nav className="flex flex-col gap-1">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activePage === item.id;
        return (
          <button
            key={item.id}
            onClick={() => {
              onPageChange(item.id);
              onClose?.();
            }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
              isActive
                ? 'bg-stone-800 text-white shadow-sm'
                : 'text-stone-500 hover:text-stone-800 hover:bg-stone-100'
            }`}
          >
            <Icon size={18} />
            <span>{item.label}</span>
            {isActive && (
              <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white/70" />
            )}
          </button>
        );
      })}
    </nav>
  );
}

export default function Sidebar({ isOpen, onClose, isMobile = false, activePage = 'dashboard', onPageChange }) {

  if (isMobile) {
    return (
      <>
        {/* Overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
            onClick={onClose}
          />
        )}

        {/* Mobile Drawer */}
        <div
          className={`fixed left-0 top-0 h-full w-64 bg-white border-r border-stone-200 z-50 lg:hidden transition-transform duration-300 transform shadow-xl ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="pt-20 px-4">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 hover:bg-stone-100 rounded-lg transition-colors"
              aria-label="Close menu"
            >
              <X size={20} className="text-stone-500" />
            </button>
            <NavList activePage={activePage} onPageChange={onPageChange} onClose={onClose} />
          </div>
        </div>
      </>
    );
  }

  // Desktop Sidebar
  return (
    <aside className="hidden lg:flex fixed left-0 top-[72px] h-[calc(100vh-72px)] w-60 bg-white border-r border-stone-200 flex-col p-4">
      <NavList activePage={activePage} onPageChange={onPageChange} />
    </aside>
  );
}
