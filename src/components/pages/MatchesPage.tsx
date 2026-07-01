import React, { useState, useEffect } from "react";
import { Swords, Calendar, Clock, Play, ArrowRight, ShieldAlert, Sparkles, Activity } from "lucide-react";
import GlassCard from "../ui/GlassCard";
import { MatchShimmer } from "../ui/Shimmer";
import { Fixture, Season } from "../../types";

interface MatchesPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export default function MatchesPage({ onNavigate }: MatchesPageProps) {
  const [loading, setLoading] = useState(true);
  const [fixtures, setFixtures] = useState<Fixture[]>([]);
  const [season, setSeason] = useState<Season | null>(null);
  const [selectedMatchday, setSelectedMatchday] = useState<number>(5);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        // Load season info
        const seasonRes = await fetch("/api/season");
        const seasonData: Season = await seasonRes.json();
        setSeason(seasonData);
        setSelectedMatchday(seasonData.currentMatchday);

        // Load fixtures
        const fixturesRes = await fetch("/api/fixtures");
        const fixturesData: Fixture[] = await fixturesRes.json();
        setFixtures(fixturesData);
      } catch (error) {
        console.error("Failed to load match listings:", error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filteredFixtures = fixtures.filter((f) => f.matchday === selectedMatchday);

  // Group matchdays for the horizontal selection pills
  const matchdays = [1, 2, 3, 4, 5, 6];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight flex items-center">
            <Swords className="w-6 h-6 mr-2 text-emerald-400" /> Fixtures & Results
          </h2>
          <p className="text-xs text-gray-400">
            Follow live results, past boards, and future schedules across ZCL matchdays.
          </p>
        </div>

        {season && (
          <div className="flex items-center space-x-1 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-xs text-emerald-400 font-bold">
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-emerald-400" />
            <span>Active Round: Matchday {season.currentMatchday}</span>
          </div>
        )}
      </div>

      {/* Premium Horizontal Matchday Selector */}
      <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-none snap-x">
        {matchdays.map((md) => {
          const isCurrent = season?.currentMatchday === md;
          const isSelected = selectedMatchday === md;

          return (
            <button
              key={md}
              onClick={() => setSelectedMatchday(md)}
              className={`flex-shrink-0 px-4 py-2.5 rounded-xl font-bold text-xs tracking-wide transition-all ${
                isSelected
                  ? "bg-emerald-500 text-neutral-950 shadow-[0_4px_12px_rgba(16,185,129,0.2)]"
                  : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
              } relative`}
            >
              Matchday {md}
              {isCurrent && !isSelected && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 border-2 border-neutral-900 rounded-full animate-ping"></span>
              )}
            </button>
          );
        })}
      </div>

      {/* Match Cards list */}
      {loading ? (
        <MatchShimmer />
      ) : filteredFixtures.length === 0 ? (
        <GlassCard className="p-12 text-center text-gray-400">
          <ShieldAlert className="w-12 h-12 mx-auto mb-4 text-emerald-500 opacity-40" />
          <p className="font-semibold text-white">No Fixtures Available</p>
          <p className="text-xs text-gray-500 mt-1">
            No games have been scheduled for Matchday {selectedMatchday} yet.
          </p>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredFixtures.map((match) => {
            const isLive = match.status === "Live";
            const isFinished = match.status === "Finished";

            return (
              <GlassCard
                key={match.id}
                onClick={() => onNavigate("match-centre", { matchId: match.id })}
                hoverable
                className={`p-6 bg-gradient-to-br from-neutral-900/80 to-black/80 transition-all border border-white/5 relative ${
                  isLive ? "border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.05)]" : ""
                }`}
              >
                {/* Status indicator badges */}
                <div className="flex justify-between items-center text-[10px] font-extrabold uppercase tracking-wider mb-4">
                  <span className="text-gray-500 font-mono flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1 text-gray-500" />
                    {match.date}
                  </span>

                  {isLive && (
                    <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-400 font-black animate-pulse">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span>
                      <span>LIVE CHESS</span>
                    </span>
                  )}

                  {isFinished && (
                    <span className="inline-flex items-center px-2 py-0.5 bg-white/10 rounded-full text-gray-300 font-bold">
                      FINISHED
                    </span>
                  )}

                  {match.status === "Scheduled" && (
                    <span className="inline-flex items-center space-x-1 px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-400 font-bold">
                      <Clock className="w-3 h-3" />
                      <span>{match.time} CAT</span>
                    </span>
                  )}
                </div>

                {/* Score and Clubs Comparison layout */}
                <div className="flex items-center justify-between py-2">
                  {/* Home Team */}
                  <div className="flex flex-col items-center space-y-2 w-28 text-center">
                    <span className="text-4xl">{match.homeTeamLogo}</span>
                    <span className="text-xs font-black text-white truncate max-w-full leading-tight">
                      {match.homeTeamName}
                    </span>
                    <span className="text-[9px] uppercase text-gray-500 font-bold tracking-wider">Home</span>
                  </div>

                  {/* score state box */}
                  <div className="flex flex-col items-center">
                    {isFinished || isLive ? (
                      <div className="flex items-center space-x-3.5 py-1 px-3 bg-white/5 border border-white/5 rounded-xl font-mono">
                        <span className="text-2xl font-black text-white tabular-nums">
                          {match.homeScore.toFixed(1)}
                        </span>
                        <span className="text-sm font-bold text-gray-600">:</span>
                        <span className="text-2xl font-black text-white tabular-nums">
                          {match.awayScore.toFixed(1)}
                        </span>
                      </div>
                    ) : (
                      <div className="px-3.5 py-1.5 bg-white/5 border border-white/5 rounded-xl font-mono text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        VS
                      </div>
                    )}
                  </div>

                  {/* Away Team */}
                  <div className="flex flex-col items-center space-y-2 w-28 text-center">
                    <span className="text-4xl">{match.awayTeamLogo}</span>
                    <span className="text-xs font-black text-white truncate max-w-full leading-tight">
                      {match.awayTeamName}
                    </span>
                    <span className="text-[9px] uppercase text-gray-500 font-bold tracking-wider">Away</span>
                  </div>
                </div>

                {/* Match Bottom footer */}
                <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-gray-400 font-mono">
                  {isLive ? (
                    <span className="text-emerald-400 font-bold flex items-center animate-pulse">
                      <Activity className="w-3.5 h-3.5 mr-1" /> Boards playing live
                    </span>
                  ) : (
                    <span className="text-gray-500">ZCL Official Match</span>
                  )}

                  <button className="text-emerald-400 font-extrabold flex items-center hover:underline bg-transparent border-0 cursor-pointer">
                    <span>{isFinished ? "Match Centre" : "Lichess Stream"}</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </button>
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
