import React from "react";
import { Home, Trophy, Swords, Shield, User, ChevronLeft, ChevronRight, BookOpen, ExternalLink } from "lucide-react";

interface CollapsibleSidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export default function CollapsibleSidebar({
  currentPage,
  onNavigate,
  isCollapsed,
  onToggleCollapse,
}: CollapsibleSidebarProps) {
  const menuItems = [
    { id: "home", label: "Dashboard", icon: Home },
    { id: "league", label: "League Standings", icon: Trophy },
    { id: "matches", label: "Fixtures & Results", icon: Swords },
    { id: "clubs", label: "Chess Clubs", icon: Shield },
    { id: "profile", label: "My Profile", icon: User },
  ];

  return (
    <aside
      className={`hidden md:flex flex-col h-screen sticky top-0 bg-neutral-950 border-r border-white/10 text-white transition-all duration-300 ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Brand area inside Sidebar */}
      <div className="flex items-center justify-between p-5 border-b border-white/10 h-[69px]">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-lg flex items-center justify-center font-black text-xs text-white">
              ZCL
            </div>
            <div>
              <p className="text-xs font-black tracking-wider text-white">ZIMBABWE CHESS</p>
              <p className="text-[9px] text-amber-400 font-extrabold tracking-widest uppercase">Official League</p>
            </div>
          </div>
        )}
        {isCollapsed && (
          <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-lg flex items-center justify-center font-black text-xs mx-auto text-white">
            ZCL
          </div>
        )}
        <button
          onClick={onToggleCollapse}
          className="p-1 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition ml-auto"
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation list */}
      <nav className="flex-1 p-4 space-y-1.5">
        <p className={`text-[9px] uppercase font-bold tracking-widest text-gray-500 mb-2 px-2 ${isCollapsed ? "text-center" : ""}`}>
          {isCollapsed ? "Menu" : "Core Competition"}
        </p>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            currentPage === item.id ||
            (item.id === "matches" && currentPage === "match-centre") ||
            (item.id === "clubs" && currentPage === "club-profile") ||
            (item.id === "profile" && currentPage === "player-profile");

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center space-x-3.5 px-3.5 py-2.5 rounded-xl text-left transition ${
                isActive
                  ? "bg-gradient-to-r from-emerald-500/20 to-emerald-500/5 text-emerald-400 border border-emerald-500/20 shadow-[0_4px_12px_rgba(16,185,129,0.05)]"
                  : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? "text-emerald-400" : "text-gray-400"}`} />
              {!isCollapsed && <span className="text-sm font-semibold">{item.label}</span>}
            </button>
          );
        })}

        {/* External links */}
        <div className="pt-6 border-t border-white/5 mt-4 space-y-1">
          {!isCollapsed && (
            <p className="text-[9px] uppercase font-bold tracking-widest text-gray-500 mb-2 px-2">
              External Portals
            </p>
          )}
          <a
            href="https://lichess.org"
            target="_blank"
            rel="noreferrer"
            className="w-full flex items-center space-x-3.5 px-3.5 py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 border border-transparent transition"
          >
            <BookOpen className="w-5 h-5 flex-shrink-0 text-gray-500" />
            {!isCollapsed && (
              <span className="text-sm font-semibold flex items-center justify-between flex-1">
                Lichess Play <ExternalLink className="w-3.5 h-3.5 opacity-60 ml-1" />
              </span>
            )}
          </a>
        </div>
      </nav>

      {/* Footer / Account status */}
      <div className="p-4 border-t border-white/10 bg-white/5">
        {isCollapsed ? (
          <div className="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center font-bold text-xs text-emerald-400 mx-auto">
            KM
          </div>
        ) : (
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-500 text-neutral-950 font-black flex items-center justify-center text-sm">
              KM
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-white truncate leading-tight">Knowledge M.</p>
              <p className="text-[10px] text-emerald-400 font-semibold tracking-wide flex items-center mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping mr-1.5"></span>
                @ZimWarrior
              </p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
