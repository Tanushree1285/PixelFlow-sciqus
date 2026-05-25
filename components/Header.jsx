'use client';

import { Menu } from 'lucide-react';

export default function Header({ onMenuClick }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-stone-200">
      <div className="flex items-center justify-between px-5 lg:px-8 py-4 w-full">

        {/* Logo Section */}
        <div className="flex items-center gap-3 cursor-pointer">

          {/* Logo Icon */}
          <div className="w-9 h-9 rounded-xl overflow-hidden shadow-sm">
            <img
              src="/apple-icon.png"
              alt="PixelFlow Logo"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Logo Text */}
          <div className="flex flex-col leading-none">
            <span className="text-stone-800 font-semibold text-lg tracking-wide">
              PixelFlow
            </span>
            <span className="text-stone-400 text-xs">
              Dashboard UI
            </span>
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3">

          {/* Status Badge */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-200 bg-emerald-50">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-600 text-xs font-medium">Live</span>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={onMenuClick}
            className="lg:hidden w-10 h-10 rounded-xl bg-stone-50 border border-stone-200 hover:border-stone-400 hover:bg-stone-100 transition-all duration-300 flex items-center justify-center group"
            aria-label="Toggle menu"
          >
            <Menu size={20} className="text-stone-500 group-hover:text-stone-800 transition-colors duration-300" />
          </button>
        </div>
      </div>
    </header>
  );
}