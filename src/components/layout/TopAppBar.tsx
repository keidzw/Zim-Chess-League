import React from "react";
import { Menu, Bell, Search, Sun, Moon, Sparkles } from "lucide-react";

interface TopAppBarProps {
  onToggleSidebar: () => void;
  onOpenSearch: () => void;
  onOpenNotifications: () => void;
  unreadCount: number;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onNavigate: (page: string) => void;
}

export default function TopAppBar({
  onToggleSidebar,
  onOpenSearch,
  onOpenNotifications,
  unreadCount,
  theme,
  onToggleTheme,
  onNavigate,
}: TopAppBarProps) {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-neutral-950/80 border-b border-white/10 px-4 py-3 flex items-center justify-between">
      {/* Brand & Toggle */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onToggleSidebar}
          className="p-1.5 hover:bg-white/10 rounded-xl text-gray-300 hover:text-white transition md:hidden"
          aria-label="Toggle Navigation Sidebar"
        >
          <Menu className="w-5.5 h-5.5" />
        </button>
        <div
          onClick={() => onNavigate("home")}
          className="flex items-center space-x-2 cursor-pointer select-none group"
        >
          <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-emerald-700 text-white rounded-xl flex items-center justify-center font-bold text-sm shadow-md shadow-emerald-950/40 relative overflow-hidden group-hover:scale-105 transition-transform duration-300">
            <span className="z-10 font-black">ZCL</span>
            <div className="absolute inset-0 bg-white/10 mix-blend-overlay rotate-12 transform scale-150"></div>
          </div>
          <div>
            <h1 className="text-sm font-black tracking-tight text-white flex items-center">
              ZIMBABWE <span className="text-emerald-400 ml-1">CHESS</span>
            </h1>
            <p className="text-[10px] uppercase font-bold tracking-widest text-amber-400">
              League Platform
            </p>
          </div>
        </div>
      </div>

      {/* Quick Status Pill */}
      <div className="hidden lg:flex items-center space-x-1 px-3 py-1 bg-white/5 border border-white/10 rounded-full font-mono text-[10px] text-emerald-400">
        <Sparkles className="w-3 h-3 text-emerald-400 animate-pulse" />
        <span className="font-bold tracking-wide uppercase">Live Matchday 5 Active</span>
      </div>

      {/* Global Action items */}
      <div className="flex items-center space-x-1.5">
        {/* Search Trigger Button */}
        <button
          onClick={onOpenSearch}
          className="p-2 hover:bg-white/10 rounded-xl text-gray-300 hover:text-white transition"
          aria-label="Global search"
        >
          <Search className="w-5 h-5" />
        </button>

        {/* Theme Toggle */}
        <button
          onClick={onToggleTheme}
          className="p-2 hover:bg-white/10 rounded-xl text-gray-300 hover:text-white transition"
          aria-label="Toggle theme mode"
        >
          {theme === "dark" ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-400" />}
        </button>

        {/* Notification Bell Badge */}
        <button
          onClick={onOpenNotifications}
          className="p-2 hover:bg-white/10 rounded-xl text-gray-300 hover:text-white transition relative"
          aria-label="Notification center"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-emerald-500 text-neutral-950 font-mono text-[9px] font-extrabold rounded-full flex items-center justify-center border-2 border-neutral-950">
              {unreadCount}
            </span>
          )}
        </button>

        {/* User Mini Profile Avatar */}
        <div
          onClick={() => onNavigate("profile")}
          className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-neutral-950 font-bold text-xs flex items-center justify-center cursor-pointer border border-white/20 hover:scale-105 transition active:scale-95"
          title="User Account"
        >
          KM
        </div>
      </div>
    </header>
  );
}
