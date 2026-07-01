import React, { useState, useEffect, useRef } from "react";
import { Search, X, User, Shield, BookOpen, ChevronRight } from "lucide-react";
import GlassCard from "../ui/GlassCard";
import { SearchResults } from "../../types";

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: string, params?: any) => void;
}

export default function GlobalSearchModal({
  isOpen,
  onClose,
  onNavigate,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResults>({
    players: [],
    teams: [],
    news: [],
  });
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setQuery("");
      setResults({ players: [], teams: [], news: [] });
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query) {
      setResults({ players: [], teams: [], news: [] });
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const data = await response.json();
        setResults(data);
      } catch (error) {
        console.error("Search failed:", error);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 md:pt-24 bg-black/60 backdrop-blur-md">
      <div className="w-full max-w-2xl transform transition-all">
        <GlassCard className="bg-neutral-900/95 border-white/10 shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center px-4 py-3 border-b border-white/10">
            <Search className="w-5 h-5 text-gray-400 mr-3" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search players, clubs, matches, or news..."
              className="flex-1 bg-transparent border-0 text-white placeholder-gray-400 focus:outline-none focus:ring-0 text-base py-1"
            />
            {query && (
              <button onClick={() => setQuery("")} className="p-1 hover:bg-white/10 rounded-full mr-2">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            )}
            <button
              onClick={onClose}
              className="px-3 py-1 bg-white/10 hover:bg-white/20 text-xs text-white rounded-lg transition"
            >
              Close
            </button>
          </div>

          {/* Results Area */}
          <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6">
            {loading && (
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-6 w-6 border-2 border-emerald-500 border-t-transparent"></div>
              </div>
            )}

            {!loading && !query && (
              <div className="text-center py-8 text-gray-400">
                <Search className="w-10 h-10 mx-auto mb-3 opacity-30 text-emerald-400" />
                <p className="text-sm font-medium">Search the League</p>
                <p className="text-xs text-gray-500 mt-1">
                  Type a player name, Lichess ID, or chess club (e.g., Harare Knights)
                </p>
              </div>
            )}

            {!loading && query && results.players.length === 0 && results.teams.length === 0 && results.news.length === 0 && (
              <div className="text-center py-8 text-gray-400">
                <p className="text-sm">No results found for &ldquo;{query}&rdquo;</p>
                <p className="text-xs text-gray-500 mt-1">Check spelling or try search terms</p>
              </div>
            )}

            {/* Players */}
            {results.players.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 flex items-center">
                  <User className="w-3.5 h-3.5 mr-1" /> Players ({results.players.length})
                </h3>
                <div className="space-y-1">
                  {results.players.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => {
                        onNavigate("player-profile", { playerId: p.id });
                        onClose();
                      }}
                      className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-emerald-500/10 hover:border-emerald-500/20 border border-white/5 cursor-pointer transition"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm">
                          {p.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div>
                          <div className="font-medium text-white text-sm">{p.name}</div>
                          <div className="text-xs text-gray-400 flex items-center">
                            <span className="font-mono text-gray-300 mr-2">@{p.username}</span>
                            <span>{p.clubLogo} {p.clubName}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="font-mono font-medium text-xs bg-white/10 text-white px-2 py-0.5 rounded">
                          {p.rating}
                        </span>
                        <ChevronRight className="w-4 h-4 text-gray-500" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Clubs */}
            {results.teams.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-400 flex items-center">
                  <Shield className="w-3.5 h-3.5 mr-1" /> Clubs ({results.teams.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {results.teams.map((t) => (
                    <div
                      key={t.id}
                      onClick={() => {
                        onNavigate("club-profile", { teamId: t.id });
                        onClose();
                      }}
                      className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-amber-500/10 hover:border-amber-500/20 border border-white/5 cursor-pointer transition"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{t.logo}</span>
                        <div>
                          <div className="font-medium text-white text-sm">{t.name}</div>
                          <div className="text-xs text-gray-400">{t.city}</div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-500" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* News */}
            {results.news.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-cyan-400 flex items-center">
                  <BookOpen className="w-3.5 h-3.5 mr-1" /> News & Analysis
                </h3>
                <div className="space-y-1">
                  {results.news.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        onNavigate("news-article", { newsId: n.id });
                        onClose();
                      }}
                      className="p-3 rounded-xl bg-white/5 hover:bg-cyan-500/10 hover:border-cyan-500/20 border border-white/5 cursor-pointer transition block"
                    >
                      <div className="font-medium text-white text-sm mb-1 line-clamp-1">{n.title}</div>
                      <div className="text-xs text-gray-400 line-clamp-1">{n.summary}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
