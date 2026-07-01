import React, { useState, useEffect } from "react";
import TopAppBar from "./components/layout/TopAppBar";
import BottomNavigation from "./components/layout/BottomNavigation";
import CollapsibleSidebar from "./components/layout/CollapsibleSidebar";
import GlobalSearchModal from "./components/layout/GlobalSearchModal";
import NotificationDrawer from "./components/layout/NotificationDrawer";

// Pages
import HomePage from "./components/pages/HomePage";
import LeaguePage from "./components/pages/LeaguePage";
import MatchesPage from "./components/pages/MatchesPage";
import MatchCentre from "./components/pages/MatchCentre";
import ClubsPage from "./components/pages/ClubsPage";
import PlayersPage from "./components/pages/PlayersPage";
import NewsDetailPage from "./components/pages/NewsDetailPage";

import { Activity, Bell, X, Info } from "lucide-react";

interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  type: "match" | "board" | "system";
}

interface Toast {
  id: string;
  title: string;
  description: string;
  type: "match" | "board" | "system";
}

export default function App() {
  // Page Routing State
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [routeParams, setRouteParams] = useState<any>({});

  // Layout states
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [sidebarOpenMobile, setSidebarOpenMobile] = useState<boolean>(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  // Overlay states
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [notificationsOpen, setNotificationsOpen] = useState<boolean>(false);

  // Notifications State
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "n-init-1",
      title: "ZCL El Clásico is Live!",
      description: "Matchday 5 Derby between Harare Knights and Bulawayo Kings has launched 6 live boards.",
      time: "18:00 CAT",
      read: false,
      type: "match",
    },
    {
      id: "n-init-2",
      title: "Board 2 Completed",
      description: "Rodwell Makoto (Harare Knights) clinches an elegant Catalan endgame win over Sogan Mupandawana.",
      time: "19:15 CAT",
      read: false,
      type: "board",
    },
    {
      id: "n-init-3",
      title: "New signing announced",
      description: "Mutare Bishops finalize signing of Mercy Gumbo to shore up Board 5 lineup.",
      time: "Yesterday",
      read: true,
      type: "system",
    },
  ]);

  // Toast banners list state
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Toggle layout collapse
  const handleToggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);
  const handleToggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  // Router dispatcher
  const handleNavigate = (page: string, params: any = {}) => {
    setCurrentPage(page);
    setRouteParams(params);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Notification methods
  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  // Add a toast notification helper
  const triggerToast = (title: string, description: string, type: "match" | "board" | "system") => {
    const newToast: Toast = {
      id: `toast-${Date.now()}`,
      title,
      description,
      type,
    };
    setToasts((prev) => [...prev, newToast]);
    // auto dismiss toast in 5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
    }, 6000);
  };

  // SIMULATE REAL-TIME MATCH UPDATES
  useEffect(() => {
    const updateEvents = [
      {
        title: "Board 1 Time Scramble!",
        description: "IM Farai Mandizha and GM Robert Gwaze enter deep time trouble on Board 1. Both under 1 minute!",
        type: "board" as const,
      },
      {
        title: "Board 6 Result Logged",
        description: "Nomalungelo Ncube (Bulawayo Kings) holds a drawn endgame position against Linda Shaba. Splitting points!",
        type: "board" as const,
      },
      {
        title: "Matchday 5 Attendance Record",
        description: "ZCL stream records 10k+ concurrent study viewers on Lichess during the Capital Derby!",
        type: "system" as const,
      },
    ];

    let currentEventIndex = 0;

    const interval = setInterval(() => {
      if (currentEventIndex >= updateEvents.length) return;

      const event = updateEvents[currentEventIndex];
      const now = new Date();
      const timeString = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")} CAT`;

      // 1. Add notification
      const newNotification: Notification = {
        id: `event-${Date.now()}`,
        title: event.title,
        description: event.description,
        time: timeString,
        read: false,
        type: event.type,
      };

      setNotifications((prev) => [newNotification, ...prev]);

      // 2. Pop corner toast alert
      triggerToast(event.title, event.description, event.type);

      currentEventIndex++;
    }, 45000); // Trigger a new development update every 45 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`min-h-screen text-gray-100 ${theme === "dark" ? "dark bg-neutral-950" : "bg-neutral-100 text-gray-900"}`}>
      <div className="flex h-screen overflow-hidden">
        {/* DESKTOP COLLAPSIBLE SIDEBAR */}
        <CollapsibleSidebar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={handleToggleSidebar}
        />

        {/* MAIN BODY CONTAINER */}
        <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
          {/* APP BAR */}
          <TopAppBar
            onToggleSidebar={() => setSidebarOpenMobile(!sidebarOpenMobile)}
            onOpenSearch={() => setSearchOpen(true)}
            onOpenNotifications={() => setNotificationsOpen(true)}
            unreadCount={unreadCount}
            theme={theme}
            onToggleTheme={handleToggleTheme}
            onNavigate={handleNavigate}
          />

          {/* PAGE INNER CONTENT BOX */}
          <main className="flex-1 overflow-y-auto px-4 md:px-6 lg:px-8 py-6 pb-24 md:pb-8">
            <div className="max-w-6xl mx-auto">
              {currentPage === "home" && <HomePage onNavigate={handleNavigate} />}
              {currentPage === "league" && <LeaguePage onNavigate={handleNavigate} />}
              {currentPage === "matches" && <MatchesPage onNavigate={handleNavigate} />}
              {currentPage === "match-centre" && (
                <MatchCentre matchId={routeParams.matchId || "m5-1"} onNavigate={handleNavigate} />
              )}
              {currentPage === "clubs" && (
                <ClubsPage selectedTeamId={routeParams.teamId} onNavigate={handleNavigate} />
              )}
              {currentPage === "club-profile" && (
                <ClubsPage selectedTeamId={routeParams.teamId} onNavigate={handleNavigate} />
              )}
              {currentPage === "profile" && (
                <PlayersPage selectedPlayerId={routeParams.playerId} onNavigate={handleNavigate} />
              )}
              {currentPage === "player-profile" && (
                <PlayersPage selectedPlayerId={routeParams.playerId} onNavigate={handleNavigate} />
              )}
              {currentPage === "news-article" && (
                <NewsDetailPage newsId={routeParams.newsId} onNavigate={handleNavigate} />
              )}
            </div>
          </main>

          {/* MOBILE NAVIGATION TABS BAR */}
          <BottomNavigation currentPage={currentPage} onNavigate={handleNavigate} />
        </div>
      </div>

      {/* GLOBAL MODALS AND OVERLAYS */}

      {/* 1. Global instantaneous search modal */}
      <GlobalSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* 2. Interactive Notification Center Panel slide-over */}
      <NotificationDrawer
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        notifications={notifications}
        onMarkAllAsRead={handleMarkAllAsRead}
        onClearAll={handleClearAll}
        onNavigate={handleNavigate}
      />

      {/* 3. FLOATING CORNER REAL-TIME TOAST ALERTS */}
      <div className="fixed bottom-16 md:bottom-6 right-4 z-50 flex flex-col space-y-2.5 max-w-sm w-full">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="p-4 bg-neutral-900/95 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl flex items-start space-x-3 text-white transition-all duration-300 animate-slide-in relative"
          >
            <div className="flex-shrink-0 mt-0.5">
              {toast.type === "board" ? (
                <div className="w-7 h-7 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                  <Activity className="w-4 h-4" />
                </div>
              ) : (
                <div className="w-7 h-7 rounded-lg bg-amber-500/15 text-amber-400 flex items-center justify-center">
                  <Bell className="w-4 h-4" />
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0 pr-4">
              <h5 className="text-xs font-black text-white leading-snug">{toast.title}</h5>
              <p className="text-[11px] text-gray-400 mt-1 leading-normal">{toast.description}</p>
            </div>

            <button
              onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
              className="p-1 hover:bg-white/10 rounded-full text-gray-500 hover:text-white transition absolute top-2 right-2"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
