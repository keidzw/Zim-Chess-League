import React, { useState, useEffect } from "react";
import { Shield, MapPin, Calendar, Award, ChevronRight, ArrowLeft, Trophy, Swords, Info, Users, BarChart2 } from "lucide-react";
import GlassCard from "../ui/GlassCard";
import { ProfileShimmer, MatchShimmer } from "../ui/Shimmer";
import { Team, TeamDetail } from "../../types";

interface ClubsPageProps {
  selectedTeamId?: string | null;
  onNavigate: (page: string, params?: any) => void;
}

type TabType = "players" | "fixtures" | "history" | "statistics";

export default function ClubsPage({ selectedTeamId, onNavigate }: ClubsPageProps) {
  const [loading, setLoading] = useState(true);
  const [teams, setTeams] = useState<Team[]>([]);
  const [activeTeamId, setActiveTeamId] = useState<string | null>(selectedTeamId || null);
  const [teamDetail, setTeamDetail] = useState<TeamDetail | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>("players");

  // Sync state if selectedTeamId prop changes
  useEffect(() => {
    if (selectedTeamId) {
      setActiveTeamId(selectedTeamId);
    }
  }, [selectedTeamId]);

  // Load all teams or team details
  useEffect(() => {
    async function loadClubsData() {
      try {
        setLoading(true);
        if (activeTeamId) {
          // Fetch single team details
          const res = await fetch(`/api/teams/${activeTeamId}`);
          if (res.ok) {
            const data: TeamDetail = await res.json();
            setTeamDetail(data);
          } else {
            console.error("Failed to load club details");
            setActiveTeamId(null);
          }
        } else {
          // Fetch all teams
          const res = await fetch("/api/teams");
          const data: Team[] = await res.json();
          setTeams(data);
        }
      } catch (error) {
        console.error("Clubs loading error:", error);
      } finally {
        setLoading(false);
      }
    }
    loadClubsData();
  }, [activeTeamId]);

  const handleBack = () => {
    setActiveTeamId(null);
    setTeamDetail(null);
    onNavigate("clubs"); // reset query params in parent
  };

  // RENDER DETAILED CLUB PROFILE
  if (activeTeamId && teamDetail) {
    return (
      <div className="space-y-6 animate-fade-in pb-12">
        {/* Back Button */}
        <button
          onClick={handleBack}
          className="inline-flex items-center space-x-1.5 text-xs font-bold text-gray-400 hover:text-white transition bg-transparent border-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Clubs Grid</span>
        </button>

        {/* 1. CLUB HERO BANNER */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-950 border border-white/10 p-6 md:p-8">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 md:gap-8">
            <span className="text-7xl md:text-8xl p-4 bg-white/5 rounded-2xl border border-white/10">
              {teamDetail.logo}
            </span>

            <div className="space-y-2 text-center md:text-left flex-1">
              <span className="inline-flex items-center space-x-1 px-3 py-1 bg-amber-500/15 border border-amber-500/20 rounded-full text-[10px] font-extrabold text-amber-400 uppercase tracking-widest">
                <Trophy className="w-3 h-3 mr-1" /> Standings Rank #{teamDetail.position}
              </span>
              <h2 className="text-3xl font-black text-white tracking-tight">{teamDetail.name}</h2>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs text-gray-400">
                <span className="flex items-center">
                  <MapPin className="w-4 h-4 text-emerald-400 mr-1.5" /> {teamDetail.city}, Zimbabwe
                </span>
                <span className="flex items-center">
                  <Calendar className="w-4 h-4 text-emerald-400 mr-1.5" /> Founded {teamDetail.founded}
                </span>
              </div>
            </div>

            {/* Quick stats panel */}
            <div className="grid grid-cols-2 gap-3 min-w-[180px]">
              <div className="p-3 bg-white/5 rounded-xl text-center border border-white/5">
                <p className="text-[9px] uppercase font-bold text-gray-500">Record</p>
                <p className="text-sm font-black text-white mt-1 font-mono">
                  {teamDetail.won}W - {teamDetail.draw}D - {teamDetail.lost}L
                </p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl text-center border border-white/5">
                <p className="text-[9px] uppercase font-bold text-gray-500">League Pts</p>
                <p className="text-sm font-black text-amber-400 mt-1 font-mono">{teamDetail.points} PTS</p>
              </div>
            </div>
          </div>
        </div>

        {/* 2. CLUB DETAIL TABS */}
        <div className="flex border-b border-white/10">
          {(["players", "fixtures", "history", "statistics"] as TabType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition ${
                activeTab === tab
                  ? "border-emerald-500 text-emerald-400 font-black"
                  : "border-transparent text-gray-400 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* 3. TABS CONTAINER DETAILS */}

        {/* TAB A: AFFILIATED PLAYERS */}
        {activeTab === "players" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
            {teamDetail.players.map((player) => (
              <GlassCard
                key={player.id}
                onClick={() => onNavigate("player-profile", { playerId: player.id })}
                hoverable
                className="p-4 bg-neutral-900/40 border-white/5 flex items-center justify-between"
              >
                <div className="flex items-center space-x-3.5">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-sm">
                    {player.avatar}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white flex items-center">
                      {player.name}
                      <span className="ml-2 font-mono text-[9px] font-black uppercase text-amber-400 bg-white/5 px-1.5 py-0.5 rounded">
                        Board {player.board}
                      </span>
                    </h4>
                    <p className="text-xs text-gray-400 mt-0.5">@{player.username}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-right">
                  <div>
                    <p className="text-xs font-mono font-bold text-emerald-400">{player.rating} ELO</p>
                    <p className="text-[10px] text-gray-500 font-mono mt-0.5">Pts: {player.seasonPts}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                </div>
              </GlassCard>
            ))}
          </div>
        )}

        {/* TAB B: CLUB MATCHES/FIXTURES */}
        {activeTab === "fixtures" && (
          <div className="space-y-4 animate-fade-in">
            {teamDetail.fixtures.map((fixture) => {
              const isHome = fixture.homeTeamId === teamDetail.id;
              const isLive = fixture.status === "Live";
              const isFinished = fixture.status === "Finished";

              return (
                <GlassCard
                  key={fixture.id}
                  onClick={() => onNavigate("match-centre", { matchId: fixture.id })}
                  hoverable
                  className="p-5 bg-neutral-900/40 border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-center space-x-3.5">
                    <span className="font-mono text-xs font-bold text-gray-500">Md {fixture.matchday}</span>
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{isHome ? fixture.awayTeamLogo : fixture.homeTeamLogo}</span>
                      <div>
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                          {isHome ? "Vs Away" : "At Home"}
                        </p>
                        <p className="text-sm font-black text-white">
                          {isHome ? fixture.awayTeamName : fixture.homeTeamName}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6">
                    {/* Score box */}
                    {(isFinished || isLive) ? (
                      <div className="px-3 py-1 bg-white/5 rounded-lg border border-white/5 font-mono text-xs font-black">
                        {fixture.homeScore} - {fixture.awayScore}
                      </div>
                    ) : (
                      <div className="px-3 py-1 bg-white/5 rounded-lg border border-white/5 font-mono text-[10px] font-bold text-amber-400 uppercase">
                        {fixture.time}
                      </div>
                    )}

                    <div className="text-right">
                      <p className="text-xs text-white font-semibold font-mono">{fixture.date}</p>
                      {isLive && <span className="text-[9px] font-bold text-emerald-400 animate-pulse block">LIVE MATCH</span>}
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-600" />
                  </div>
                </GlassCard>
              );
            })}
          </div>
        )}

        {/* TAB C: HISTORY NARRATIVE */}
        {activeTab === "history" && (
          <GlassCard className="p-6 bg-neutral-900/40 border-white/5 space-y-4 animate-fade-in">
            <h4 className="text-sm font-black uppercase text-amber-400 tracking-wider flex items-center">
              <Info className="w-4 h-4 mr-1.5" /> Club History & Legacy
            </h4>
            <p className="text-sm text-gray-300 leading-relaxed">
              {teamDetail.history}
            </p>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-xs text-gray-400">
              <p className="font-bold text-white mb-1">Affiliated Headquarters:</p>
              <p>ZCL Official Club Center, {teamDetail.city}, Zimbabwe</p>
            </div>
          </GlassCard>
        )}

        {/* TAB D: STATISTICS */}
        {activeTab === "statistics" && (
          <GlassCard className="p-6 bg-neutral-900/40 border-white/5 space-y-6 animate-fade-in">
            <h4 className="text-sm font-black uppercase text-cyan-400 tracking-wider">Club League Metrics</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-white/5 rounded-xl text-center border border-white/5 space-y-1">
                <p className="text-[10px] uppercase font-bold text-gray-500">Board Points For (GF)</p>
                <p className="text-2xl font-black text-emerald-400 font-mono">{teamDetail.gf.toFixed(1)}</p>
              </div>
              <div className="p-4 bg-white/5 rounded-xl text-center border border-white/5 space-y-1">
                <p className="text-[10px] uppercase font-bold text-gray-500">Board Points Against (GA)</p>
                <p className="text-2xl font-black text-red-400 font-mono">{teamDetail.ga.toFixed(1)}</p>
              </div>
              <div className="p-4 bg-white/5 rounded-xl text-center border border-white/5 space-y-1">
                <p className="text-[10px] uppercase font-bold text-gray-500">Board Point Difference (GD)</p>
                <p className={`text-2xl font-black font-mono ${teamDetail.gd >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                  {teamDetail.gd >= 0 ? `+${teamDetail.gd.toFixed(1)}` : teamDetail.gd.toFixed(1)}
                </p>
              </div>
            </div>
          </GlassCard>
        )}
      </div>
    );
  }

  // RENDER COMPLETE CLUBS GRID
  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-black text-white tracking-tight flex items-center">
          <Shield className="w-6 h-6 mr-2 text-emerald-400" /> Chess Clubs
        </h2>
        <p className="text-xs text-gray-400">
          Zimbabwe Chess League Season 4 Club Rosters & History
        </p>
      </div>

      {loading ? (
        <MatchShimmer />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teams.map((team) => (
            <GlassCard
              key={team.id}
              onClick={() => setActiveTeamId(team.id)}
              hoverable
              className="bg-neutral-900/40 border-white/5 flex flex-col justify-between"
            >
              <div className="p-5 space-y-4">
                {/* Logo and Name */}
                <div className="flex items-center space-x-3.5">
                  <span className="text-4xl p-2 bg-white/5 rounded-xl border border-white/5">
                    {team.logo}
                  </span>
                  <div>
                    <h3 className="text-base font-black text-white tracking-tight hover:text-emerald-400 transition leading-snug">
                      {team.name}
                    </h3>
                    <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider flex items-center mt-1">
                      <MapPin className="w-3.5 h-3.5 mr-1 text-emerald-400" /> {team.city}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                  {team.history}
                </p>
              </div>

              {/* Stats Footer bar */}
              <div className="px-5 py-4 bg-white/5 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                <span className="text-gray-500 font-sans font-bold">Pos #{team.position}</span>
                <div className="flex items-center space-x-4">
                  <span className="text-emerald-400 font-bold">{team.gf} BP</span>
                  <span className="text-amber-400 font-black">{team.points} PTS</span>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}
