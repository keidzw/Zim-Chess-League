import React, { useState, useEffect } from "react";
import { User, Shield, Search, Star, Award, ArrowLeft, ChevronRight, CheckCircle2, ShieldAlert, Sparkles, BookOpen, Activity } from "lucide-react";
import GlassCard from "../ui/GlassCard";
import { TableShimmer, ProfileShimmer } from "../ui/Shimmer";
import { Player, PlayerDetail, Team } from "../../types";

interface PlayersPageProps {
  selectedPlayerId?: string | null;
  onNavigate: (page: string, params?: any) => void;
}

export default function PlayersPage({ selectedPlayerId, onNavigate }: PlayersPageProps) {
  const [loading, setLoading] = useState(true);
  const [players, setPlayers] = useState<Player[]>([]);
  const [clubs, setClubs] = useState<Team[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClub, setSelectedClub] = useState("");
  const [sortBy, setSortBy] = useState("rating"); // rating, points, winrate

  const [activePlayerId, setActivePlayerId] = useState<string | null>(selectedPlayerId || null);
  const [playerDetail, setPlayerDetail] = useState<PlayerDetail | null>(null);

  // Sync state if selectedPlayerId changes
  useEffect(() => {
    if (selectedPlayerId) {
      setActivePlayerId(selectedPlayerId);
    }
  }, [selectedPlayerId]);

  // Load clubs list for the filter dropdown
  useEffect(() => {
    async function loadClubs() {
      try {
        const res = await fetch("/api/teams");
        if (res.ok) {
          const data = await res.json();
          setClubs(data);
        }
      } catch (error) {
        console.error("Clubs fetch failed", error);
      }
    }
    loadClubs();
  }, []);

  // Fetch players with queries
  useEffect(() => {
    async function loadPlayersData() {
      try {
        setLoading(true);
        if (activePlayerId) {
          // Load individual profile
          const res = await fetch(`/api/players/${activePlayerId}`);
          if (res.ok) {
            const data: PlayerDetail = await res.json();
            setPlayerDetail(data);
          } else {
            console.error("Failed to load player details");
            setActivePlayerId(null);
          }
        } else {
          // Load list with query params
          const url = `/api/players?sortBy=${sortBy}&clubId=${selectedClub}&q=${encodeURIComponent(searchQuery)}`;
          const res = await fetch(url);
          const data: Player[] = await res.json();
          setPlayers(data);
        }
      } catch (error) {
        console.error("Players loading error:", error);
      } finally {
        setLoading(false);
      }
    }
    loadPlayersData();
  }, [activePlayerId, sortBy, selectedClub, searchQuery]);

  const handleBack = () => {
    setActivePlayerId(null);
    setPlayerDetail(null);
    onNavigate("profile"); // reset search state
  };

  // RENDER DETAILED PLAYER PROFILE
  if (activePlayerId && playerDetail) {
    const totalGames = playerDetail.played || 1;
    const winPercentage = ((playerDetail.won / totalGames) * 100).toFixed(0);

    return (
      <div className="space-y-6 animate-fade-in pb-12">
        {/* Back Button */}
        <button
          onClick={handleBack}
          className="inline-flex items-center space-x-1.5 text-xs font-bold text-gray-400 hover:text-white transition bg-transparent border-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Leaderboard</span>
        </button>

        {/* 1. PROFILE HEADER */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-950 border border-white/10 p-6 md:p-8">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl"></div>

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 md:gap-8">
            {/* Avatar block */}
            <div className="w-24 h-24 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 flex items-center justify-center font-black text-2xl relative">
              {playerDetail.avatar}
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-amber-500 border-2 border-neutral-950 rounded-lg flex items-center justify-center text-xs font-mono font-bold text-neutral-950">
                {playerDetail.board}
              </div>
            </div>

            <div className="space-y-2 text-center md:text-left flex-1">
              <span className="inline-flex items-center space-x-1 px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[10px] font-mono text-gray-400">
                <span>@{playerDetail.username}</span>
              </span>
              <h2 className="text-3xl font-black text-white tracking-tight">{playerDetail.name}</h2>
              <p
                onClick={() => onNavigate("club-profile", { teamId: playerDetail.clubId })}
                className="text-sm text-emerald-400 font-bold hover:underline cursor-pointer inline-flex items-center"
              >
                {playerDetail.clubLogo} {playerDetail.clubName}
              </p>
            </div>

            {/* Quick stats ELO / PTS */}
            <div className="flex space-x-4">
              <div className="p-4 bg-white/5 rounded-2xl text-center border border-white/5 min-w-[100px]">
                <p className="text-[9px] uppercase font-bold text-gray-500">Lichess ELO</p>
                <p className="text-xl font-black text-white mt-1 font-mono">{playerDetail.rating}</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl text-center border border-white/5 min-w-[100px]">
                <p className="text-[9px] uppercase font-bold text-gray-500">ZCL Points</p>
                <p className="text-xl font-black text-amber-400 mt-1 font-mono">{playerDetail.seasonPts}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 2. STATS ROW & ACHIEVEMENTS PANEL */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Quick Metrics columns */}
          <div className="space-y-6 md:col-span-1">
            <GlassCard className="p-5 space-y-4 bg-neutral-900/40 border-white/5">
              <h4 className="text-xs uppercase font-extrabold text-emerald-400 tracking-wider">Competition Metrics</h4>

              <div className="grid grid-cols-2 gap-3 font-mono">
                <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-center">
                  <span className="text-[9px] text-gray-500 font-bold uppercase">Games Win %</span>
                  <p className="text-lg font-black text-white mt-1">{winPercentage}%</p>
                </div>
                <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-center">
                  <span className="text-[9px] text-gray-500 font-bold uppercase">Streak</span>
                  <p className="text-lg font-black text-amber-400 mt-1">{playerDetail.streak}</p>
                </div>
              </div>

              <div className="space-y-3 pt-2 text-xs">
                <div className="flex justify-between py-1.5 border-b border-white/5">
                  <span className="text-gray-500 font-semibold uppercase">Games Record</span>
                  <span className="font-bold text-white font-mono">
                    {playerDetail.won}W - {playerDetail.draw}D - {playerDetail.lost}L
                  </span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-white/5">
                  <span className="text-gray-500 font-semibold uppercase">Fav. Opening</span>
                  <span className="font-bold text-white">{playerDetail.opening}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-white/5">
                  <span className="text-gray-500 font-semibold uppercase">Accuracy Estimate</span>
                  <span className="font-bold text-emerald-400 font-mono">{playerDetail.accuracy}</span>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Achievements & History Details column */}
          <div className="md:col-span-2 space-y-6">
            {/* Achievements Card */}
            <GlassCard className="p-6 space-y-4 bg-neutral-900/40 border-white/5">
              <h4 className="text-sm font-black uppercase text-amber-400 tracking-wider flex items-center">
                <Award className="w-5 h-5 mr-1.5 text-amber-400" /> Season Achievements ({playerDetail.achievements.length})
              </h4>

              {playerDetail.achievements.length === 0 ? (
                <p className="text-xs text-gray-500 italic py-2">No special achievements logged in this season yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {playerDetail.achievements.map((ach, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center flex-shrink-0">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white leading-snug">{ach.title}</p>
                        <p className="text-[10px] text-gray-400 mt-1 leading-normal">{ach.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </GlassCard>

            {/* Recent Match History */}
            <GlassCard className="p-6 space-y-4 bg-neutral-900/40 border-white/5">
              <h4 className="text-sm font-black uppercase text-cyan-400 tracking-wider flex items-center">
                <Activity className="w-5 h-5 mr-1.5 text-cyan-400" /> Recent League Activity
              </h4>

              {playerDetail.recentMatches.length === 0 ? (
                <p className="text-xs text-gray-500 italic py-2">No match histories available for this player.</p>
              ) : (
                <div className="divide-y divide-white/5">
                  {playerDetail.recentMatches.map((match, idx) => (
                    <div key={idx} className="flex justify-between items-center py-3 first:pt-0 last:pb-0">
                      <div className="flex items-center space-x-3.5">
                        <span className="font-mono text-xs font-bold text-gray-500">Md {match.matchday}</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-xl">{match.opponentLogo}</span>
                          <div>
                            <p className="text-[9px] uppercase text-gray-500 font-bold leading-none">Opponent</p>
                            <p className="text-xs font-black text-white mt-1 leading-tight">{match.opponentName}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <span className="font-mono text-xs font-bold text-gray-300">
                          {match.isHome ? "Home Match" : "Away Match"}
                        </span>
                        <div className="px-2 py-0.5 rounded bg-white/5 font-mono text-[10px] text-emerald-400 font-bold">
                          {match.isHome ? `${match.homeScore} - ${match.awayScore}` : `${match.awayScore} - ${match.homeScore}`}
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-600" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </GlassCard>
          </div>
        </div>
      </div>
    );
  }

  // RENDER GLOBAL LEADERBOARD LIST
  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight flex items-center">
            <User className="w-6 h-6 mr-2 text-emerald-400" /> Global Leaderboard
          </h2>
          <p className="text-xs text-gray-400">
            Compare active league players, ELO rankings, board assignments, and season statistics.
          </p>
        </div>
      </div>

      {/* Leaderboard Filters Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {/* Search Input bar */}
        <div className="relative md:col-span-2">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search player name or username..."
            className="w-full pl-9 pr-4 py-2 bg-neutral-900/80 border border-white/10 rounded-xl text-xs text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        {/* Club Filter */}
        <div>
          <select
            value={selectedClub}
            onChange={(e) => setSelectedClub(e.target.value)}
            className="w-full px-3 py-2 bg-neutral-900/80 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
          >
            <option value="">All Clubs / Teams</option>
            {clubs.map((club) => (
              <option key={club.id} value={club.id}>
                {club.logo} {club.name}
              </option>
            ))}
          </select>
        </div>

        {/* Sort selector */}
        <div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full px-3 py-2 bg-neutral-900/80 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
          >
            <option value="rating">Sort by Rating (ELO)</option>
            <option value="points">Sort by Season Points</option>
            <option value="winrate">Sort by Win Percentage</option>
          </select>
        </div>
      </div>

      {/* Players Standings Leaderboard Table */}
      {loading ? (
        <GlassCard className="p-6">
          <TableShimmer />
        </GlassCard>
      ) : players.length === 0 ? (
        <GlassCard className="p-12 text-center text-gray-400">
          <ShieldAlert className="w-12 h-12 mx-auto mb-4 text-amber-500" />
          <p className="font-semibold text-white">No Players Matched</p>
          <p className="text-xs text-gray-500 mt-1">Please refine your search parameters or query keywords.</p>
        </GlassCard>
      ) : (
        <GlassCard className="p-1 bg-neutral-900/60 border-white/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-neutral-950 sticky top-0 z-10 border-b border-white/10">
                <tr className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                  <th className="py-4 pl-4 w-12 text-center">Rank</th>
                  <th className="py-4 min-w-[180px]">Player details</th>
                  <th className="py-4">Affiliation</th>
                  <th className="py-4 text-center w-24">Rating</th>
                  <th className="py-4 text-center w-24">W-D-L</th>
                  <th className="py-4 text-center w-24">Streak</th>
                  <th className="py-4 text-center w-24 pr-4">Pts</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/5 font-mono text-xs text-white">
                {players.map((player, idx) => (
                  <tr
                    key={player.id}
                    onClick={() => setActivePlayerId(player.id)}
                    className="hover:bg-white/5 cursor-pointer transition"
                  >
                    {/* Rank index */}
                    <td className="py-3.5 pl-4 text-center font-bold text-gray-400 tabular-nums">
                      {idx + 1}
                    </td>

                    {/* Name, username & board avatar */}
                    <td className="py-3.5 font-sans font-bold">
                      <div className="flex items-center space-x-3">
                        <div className="w-8.5 h-8.5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-xs">
                          {player.avatar}
                        </div>
                        <div>
                          <p className="text-sm font-black text-white hover:text-emerald-400 transition leading-tight">
                            {player.name}
                          </p>
                          <span className="text-[10px] text-gray-500 font-mono font-medium leading-none mt-1 block">
                            @{player.username} • Board {player.board}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Club affiliation */}
                    <td className="py-3.5 font-sans font-semibold text-gray-300">
                      <div className="flex items-center space-x-1.5">
                        <span>{player.clubLogo}</span>
                        <span className="truncate max-w-[130px]">{player.clubName}</span>
                      </div>
                    </td>

                    {/* ELO Rating */}
                    <td className="py-3.5 text-center text-amber-400 font-extrabold tabular-nums">
                      {player.rating}
                    </td>

                    {/* Record */}
                    <td className="py-3.5 text-center text-gray-400 tabular-nums">
                      {player.won}-{player.draw}-{player.lost}
                    </td>

                    {/* Win streak */}
                    <td className="py-3.5 text-center font-bold tabular-nums">
                      <span className={`px-1.5 py-0.5 rounded text-[10px] ${
                        player.streak.includes("W")
                          ? "bg-emerald-500/20 text-emerald-400"
                          : player.streak.includes("D")
                          ? "bg-slate-500/20 text-slate-300"
                          : "bg-red-500/20 text-red-400"
                      }`}>
                        {player.streak}
                      </span>
                    </td>

                    {/* Points scored */}
                    <td className="py-3.5 text-center font-black text-emerald-400 text-sm pr-4 tabular-nums">
                      {player.seasonPts.toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
