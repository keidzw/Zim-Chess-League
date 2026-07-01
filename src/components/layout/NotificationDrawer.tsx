import React from "react";
import { X, Bell, Shield, Zap, RefreshCw, Trophy } from "lucide-react";
import GlassCard from "../ui/GlassCard";

interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  type: "match" | "board" | "system";
}

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: Notification[];
  onMarkAllAsRead: () => void;
  onClearAll: () => void;
  onNavigate: (page: string, params?: any) => void;
}

export default function NotificationDrawer({
  isOpen,
  onClose,
  notifications,
  onMarkAllAsRead,
  onClearAll,
  onNavigate,
}: NotificationDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-sm flex justify-end">
      {/* Tap outside to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer Body */}
      <div className="relative w-full max-w-md h-full bg-neutral-900/95 border-l border-white/10 shadow-2xl flex flex-col z-10">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 bg-emerald-500/10 text-emerald-400 flex items-center justify-center rounded-xl">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">Notification Hub</h2>
              <p className="text-xs text-gray-400">Live league status & events</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Controls */}
        {notifications.length > 0 && (
          <div className="flex justify-between items-center px-6 py-3 bg-white/5 border-b border-white/5 text-xs text-gray-400">
            <button onClick={onMarkAllAsRead} className="hover:text-emerald-400 transition flex items-center">
              Mark all as read
            </button>
            <button onClick={onClearAll} className="hover:text-red-400 transition">
              Clear all
            </button>
          </div>
        )}

        {/* Body Items list */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {notifications.length === 0 ? (
            <div className="text-center py-24 text-gray-400">
              <Bell className="w-12 h-12 mx-auto mb-4 opacity-20 text-emerald-400" />
              <p className="text-sm font-medium">No Notifications</p>
              <p className="text-xs text-gray-500 mt-1">You are fully up to date with the league.</p>
            </div>
          ) : (
            notifications.map((n) => (
              <GlassCard
                key={n.id}
                onClick={() => {
                  if (n.type === "match" || n.type === "board") {
                    onNavigate("match-centre", { matchId: "m5-1" });
                    onClose();
                  }
                }}
                className={`border-white/5 relative p-4 transition-all duration-300 ${
                  !n.read ? "border-l-4 border-l-emerald-500 bg-white/10" : "bg-white/5 opacity-80"
                }`}
              >
                <div className="flex space-x-3.5">
                  <div className="flex-shrink-0 mt-0.5">
                    {n.type === "match" && (
                      <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
                        <Trophy className="w-4 h-4" />
                      </div>
                    )}
                    {n.type === "board" && (
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                        <Zap className="w-4 h-4" />
                      </div>
                    )}
                    {n.type === "system" && (
                      <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
                        <RefreshCw className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <p className={`text-sm text-white font-semibold leading-snug ${!n.read ? "" : "text-gray-200"}`}>
                        {n.title}
                      </p>
                      <span className="font-mono text-[10px] text-gray-500 flex-shrink-0 ml-2">{n.time}</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">{n.description}</p>
                    {(n.type === "match" || n.type === "board") && (
                      <div className="mt-3 flex items-center text-[10px] font-semibold text-emerald-400 hover:text-emerald-300 transition">
                        OPEN MATCH CENTRE <span className="ml-1">→</span>
                      </div>
                    )}
                  </div>
                </div>
              </GlassCard>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
