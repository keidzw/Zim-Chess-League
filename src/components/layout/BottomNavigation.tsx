import React from "react";
import { Home, Trophy, Swords, Shield, User } from "lucide-react";

interface BottomNavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function BottomNavigation({
  currentPage,
  onNavigate,
}: BottomNavigationProps) {
  const tabs = [
    { id: "home", label: "Home", icon: Home },
    { id: "league", label: "League", icon: Trophy },
    { id: "matches", label: "Matches", icon: Swords },
    { id: "clubs", label: "Clubs", icon: Shield },
    { id: "profile", label: "Me", icon: User },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 backdrop-blur-xl bg-neutral-950/90 border-t border-white/10 px-2 py-1 flex justify-around items-center">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = currentPage === tab.id || (tab.id === "matches" && currentPage === "match-centre") || (tab.id === "clubs" && currentPage === "club-profile") || (tab.id === "profile" && currentPage === "player-profile");
        return (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            className="flex flex-col items-center justify-center py-1.5 flex-1 text-gray-400 focus:outline-none relative group"
          >
            {/* Active Glow */}
            {isActive && (
              <span className="absolute -top-1 w-8 h-1 bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full shadow-[0_0_12px_rgba(16,185,129,0.5)]"></span>
            )}
            <Icon
              className={`w-5 h-5 transition-transform duration-300 group-active:scale-90 ${
                isActive ? "text-emerald-400 scale-105" : "text-gray-400 hover:text-white"
              }`}
            />
            <span
              className={`text-[10px] mt-1 font-medium tracking-wide transition-colors ${
                isActive ? "text-emerald-400 font-bold" : "text-gray-400"
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
