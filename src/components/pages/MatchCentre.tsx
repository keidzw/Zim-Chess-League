import React, { useState, useEffect } from "react";
import { Play, ExternalLink, Calendar, Users, Award, ShieldAlert, BarChart2, ListCollapse, Clock, BookOpen, Activity, ChevronRight, Share2 } from "lucide-react";
import GlassCard from "../ui/GlassCard";
import { ProfileShimmer } from "../ui/Shimmer";
import { FixtureDetail, Board, MatchEvent } from "../../types";

interface MatchCentreProps {
  matchId: string;
  onNavigate: (page: string, params?: any) => void;
}

type TabType = "overview" | "boards" | "timeline" | "statistics";

export default function MatchCentre({ matchId, onNavigate }: MatchCentreProps) {
  const [loading, setLoading] = useState(true);
  const [match, setMatch] = useState<FixtureDetail | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>("overview");

  useEffect(() => {
    async function loadMatchCentre() {
      try {
        setLoading(true);
        const res = await fetch(`/api/fixtures/${matchId}`);
        if (!res.ok) {
          throw new Error("Match not found");
        }
        const data: FixtureDetail = await res.json();
        setMatch(data);
      } catch (error) {
        console.error("Match center load failed:", error);
      } finally {
        setLoading(false);
      }
    }
    loadMatchCentre();
  }, [matchId]);

  if (loading) {
    return (
      <div className="p-6">
        <ProfileShimmer />
      </div>
    );
  }

  if (!match) {
    return (
      <GlassCard className="p-12 text-center text-gray-400">
        <ShieldAlert className="w-12 h-12 mx-auto mb-4 text-red-500" />
        <h3 className="text-lg font-bold text-white">Fixture Not Found</h3>
        <p className="text-xs text-gray-500 mt-1">This match ID does not exist or has not been loaded.</p>
        <button
          onClick={() => onNavigate("matches")}
          className="mt-6 px-4 py-2 bg-emerald-500 text-neutral-950 font-bold rounded-xl text-xs transition"
        >
          Back to Fixtures
        </button>
      </GlassCard>
    );
  }

  const isLive = match.status === "Live";
  const isFinished = match.status === "Finished";

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 1. MATCH CENTRE HERO */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-neutral-900/90 via-black/95 to-neutral-950 border border-white/10 p-6 md:p-8">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[150px] bg-emerald-500/10 rounded-full blur-3xl"></div>

        {/* Top Header Indicators */}
        <div className="flex justify-between items-center relative z-10 text-[10px] uppercase font-extrabold tracking-widest text-gray-400 mb-6">
          <span className="flex items-center">
            <Calendar className="w-3.5 h-3.5 mr-1 text-emerald-400" /> Matchday {match.matchday} • Season 4
          </span>

          {isLive && (
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-emerald-500/15 border border-emerald-500/30 rounded-full text-emerald-400 font-black animate-pulse">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
              <span>LIVE MATCH CENTRE</span>
            </span>
          )}

          {isFinished && (
            <span className="inline-flex items-center px-3 py-1 bg-white/10 border border-white/5 rounded-full text-gray-300 font-bold">
              FINISHED RESULT
            </span>
          )}

          {match.status === "Scheduled" && (
            <span className="inline-flex items-center px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-400 font-bold">
              SCHEDULED FOR {match.time}
            </span>
          )}
        </div>

        {/* Large Comparison Score display */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-6 relative z-10 text-center py-4">
          {/* Home Club */}
          <div
            onClick={() => onNavigate("club-profile", { teamId: match.homeTeamId })}
            className="flex flex-col items-center space-y-3 cursor-pointer group"
          >
            <span className="text-6xl md:text-7xl group-hover:scale-105 transition-transform duration-300">{match.homeTeamLogo}</span>
            <div>
              <h3 className="text-xl font-black text-white leading-tight hover:text-emerald-400 transition">{match.homeTeamName}</h3>
              <p className="text-xs text-gray-500 font-bold tracking-widest uppercase mt-1">Harare</p>
            </div>
          </div>

          {/* Core Score/Countdown */}
          <div className="flex flex-col items-center justify-center space-y-3">
            {isFinished || isLive ? (
              <div className="inline-flex items-center space-x-6 px-6 py-2.5 bg-white/5 border border-white/10 rounded-2xl font-mono relative shadow-2xl">
                <span className="text-5xl font-black text-white tracking-tighter tabular-nums">{match.homeScore.toFixed(1)}</span>
                <span className="text-2xl font-bold text-gray-600">:</span>
                <span className="text-5xl font-black text-white tracking-tighter tabular-nums">{match.awayScore.toFixed(1)}</span>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 font-mono text-center">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Kickoff Countdown</p>
                <p className="text-xl font-black text-amber-400 mt-1 tabular-nums">18:00 CAT</p>
              </div>
            )}

            <p className="text-xs text-gray-400 font-medium">
              Study Room ID: <span className="font-mono text-emerald-400 font-bold">ZCL-M5</span>
            </p>
          </div>

          {/* Away Club */}
          <div
            onClick={() => onNavigate("club-profile", { teamId: match.awayTeamId })}
            className="flex flex-col items-center space-y-3 cursor-pointer group"
          >
            <span className="text-6xl md:text-7xl group-hover:scale-105 transition-transform duration-300">{match.awayTeamLogo}</span>
            <div>
              <h3 className="text-xl font-black text-white leading-tight hover:text-emerald-400 transition">{match.awayTeamName}</h3>
              <p className="text-xs text-gray-500 font-bold tracking-widest uppercase mt-1">Bulawayo</p>
            </div>
          </div>
        </div>

        {/* Deep link button footer */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap justify-between items-center gap-4 relative z-10">
          <div className="flex items-center space-x-3 text-xs text-gray-400">
            <span className="flex items-center text-emerald-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2"></span>
              {isLive ? "Lichess Multi-Board Sync active" : "Historical record persisted"}
            </span>
          </div>

          <div className="flex space-x-3">
            <a
              href={match.lichessRoomUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-extrabold text-xs rounded-xl shadow-lg transition transform hover:scale-[1.02] active:scale-95"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Watch Study on Lichess</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* 2. TAB CONTROLLER SELECTOR */}
      <div className="flex border-b border-white/10">
        {(["overview", "boards", "timeline", "statistics"] as TabType[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition ${
              activeTab === tab
                ? "border-emerald-500 text-emerald-400 font-black"
                : "border-transparent text-gray-400 hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 3. ACTIVE TAB CONTENT */}

      {/* TAB A: OVERVIEW */}
      {activeTab === "overview" && (
        <div className="space-y-6 animate-fade-in">
          {/* Quick Stats Banner widgets */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <GlassCard className="p-4 space-y-1 bg-neutral-900/40 border-white/5">
              <p className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Total Boards</p>
              <p className="text-xl font-black text-white font-mono tabular-nums">06</p>
            </GlassCard>
            <GlassCard className="p-4 space-y-1 bg-neutral-900/40 border-white/5">
              <p className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Completed Boards</p>
              <p className="text-xl font-black text-emerald-400 font-mono tabular-nums">
                {match.statistics.completedBoards} / 6
              </p>
            </GlassCard>
            <GlassCard className="p-4 space-y-1 bg-neutral-900/40 border-white/5">
              <p className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Board Wins (H / A)</p>
              <p className="text-xl font-black text-amber-400 font-mono tabular-nums">
                {match.statistics.homeWins} - {match.statistics.awayWins}
              </p>
            </GlassCard>
            <GlassCard className="p-4 space-y-1 bg-neutral-900/40 border-white/5">
              <p className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Est. Accuracies</p>
              <p className="text-xl font-black text-cyan-400 font-mono tabular-nums">94.2%</p>
            </GlassCard>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left overview cards column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Highlight summary card */}
              <GlassCard className="p-6 space-y-4 bg-neutral-900/40 border-white/5">
                <h4 className="text-sm font-black uppercase text-amber-400 tracking-wider">Match Overview</h4>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Harare Knights and Bulawayo Kings play a crucial matchday derby. Known as the ZCL El Clásico, this match centers around board 1, featuring legendary GM Robert Gwaze and IM Farai Mandizha, which has drawn thousands of chess players online on Lichess.
                </p>
                <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-xs text-gray-400 leading-relaxed">
                  <strong>Spectator Tip:</strong> You can open Lichess directly from any board below to analyze the active positions with SF16. Live score updates and moves synchronize automatically in the background.
                </div>
              </GlassCard>

              {/* Boards Quick Summary table */}
              <GlassCard className="p-5 space-y-3 bg-neutral-900/40 border-white/5">
                <h4 className="text-sm font-black uppercase text-emerald-400 tracking-wider">Quick Boards Standings</h4>
                <div className="divide-y divide-white/5 font-sans">
                  {match.boards.map((board) => (
                    <div key={board.boardNumber} className="flex justify-between items-center py-3">
                      <div className="flex items-center space-x-3">
                        <span className="font-mono text-xs font-bold text-gray-500">Bd {board.boardNumber}</span>
                        <div>
                          <p className="text-xs text-white font-bold leading-none">{board.homePlayerName}</p>
                          <span className="text-[10px] text-gray-500 font-mono mt-0.5">White • {board.homePlayerRating}</span>
                        </div>
                      </div>

                      {/* Board Result/State Indicator */}
                      <div className="px-3 py-1 bg-white/5 rounded-lg border border-white/5 font-mono text-[10px] font-bold">
                        {board.status === "Live" ? (
                          <span className="text-emerald-400 animate-pulse flex items-center space-x-1">
                            <span className="w-1 h-1 rounded-full bg-emerald-400"></span>
                            <span>LIVE</span>
                          </span>
                        ) : board.result ? (
                          <span className="text-white font-black">{board.result}</span>
                        ) : (
                          <span className="text-gray-500">SCHED</span>
                        )}
                      </div>

                      <div className="flex items-center space-x-3 text-right">
                        <div>
                          <p className="text-xs text-white font-bold leading-none">{board.awayPlayerName}</p>
                          <span className="text-[10px] text-gray-500 font-mono mt-0.5">Black • {board.awayPlayerRating}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>

            {/* Right side match day details */}
            <div className="space-y-6">
              <GlassCard className="p-5 space-y-4 bg-neutral-900/40 border-white/5">
                <h4 className="text-sm font-black uppercase text-cyan-400 tracking-wider">Details & Logistics</h4>
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-gray-500 font-bold uppercase">Time Control</span>
                    <span className="font-semibold text-white">10 + 5 Rapid</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-gray-500 font-bold uppercase">Platform</span>
                    <span className="font-semibold text-emerald-400">Lichess Official Study</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-gray-500 font-bold uppercase">Tournament Director</span>
                    <span className="font-semibold text-white">Simbarashe Murimi</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-gray-500 font-bold uppercase">Fair Play Officer</span>
                    <span className="font-semibold text-white">Kudzai Chiruka</span>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      )}

      {/* TAB B: BOARDS LISTING */}
      {activeTab === "boards" && (
        <div className="space-y-6 animate-fade-in">
          {match.boards.map((board) => {
            const isLiveBd = board.status === "Live";
            const isFinishedBd = board.status === "Finished";

            return (
              <GlassCard
                key={board.boardNumber}
                className={`p-5 md:p-6 bg-neutral-900/40 border-white/5 relative ${
                  isLiveBd ? "border-emerald-500/20" : ""
                }`}
              >
                {/* Board Number top indicator */}
                <div className="flex justify-between items-center text-[10px] font-extrabold uppercase tracking-wider mb-4 border-b border-white/5 pb-3">
                  <span className="text-amber-400 font-mono">BOARD {board.boardNumber}</span>
                  {isLiveBd && (
                    <span className="text-emerald-400 font-black flex items-center space-x-1.5 animate-pulse">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span>
                      <span>ACTIVE PLAYING</span>
                    </span>
                  )}
                  {isFinishedBd && (
                    <span className="text-gray-400 font-bold">
                      BOARD COMPLETED • {board.result}
                    </span>
                  )}
                  {board.status === "Scheduled" && (
                    <span className="text-gray-500">SCHEDULED</span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4 text-center">
                  {/* Home Player details */}
                  <div className="flex flex-col items-center space-y-1">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-xs">
                      {board.homePlayerName.split(" ").map(n => n[0]).join("")}
                    </div>
                    <p className="text-sm font-bold text-white">{board.homePlayerName}</p>
                    <p className="text-[10px] font-mono text-gray-500">
                      White • rating: <span className="text-amber-400">{board.homePlayerRating}</span>
                    </p>
                  </div>

                  {/* score / state */}
                  <div className="flex flex-col items-center space-y-2">
                    {isFinishedBd ? (
                      <div className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-xl font-mono font-black text-lg text-amber-400">
                        {board.result}
                      </div>
                    ) : isLiveBd ? (
                      <div className="px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-xl font-mono text-xs font-black text-emerald-400 animate-pulse uppercase tracking-widest">
                        LIVE STUDY
                      </div>
                    ) : (
                      <div className="px-4 py-1.5 bg-white/5 border border-white/5 rounded-xl font-mono text-xs font-bold text-gray-500">
                        VS
                      </div>
                    )}
                  </div>

                  {/* Away Player details */}
                  <div className="flex flex-col items-center space-y-1">
                    <div className="w-10 h-10 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-xs">
                      {board.awayPlayerName.split(" ").map(n => n[0]).join("")}
                    </div>
                    <p className="text-sm font-bold text-white">{board.awayPlayerName}</p>
                    <p className="text-[10px] font-mono text-gray-500">
                      Black • rating: <span className="text-amber-400">{board.awayPlayerRating}</span>
                    </p>
                  </div>
                </div>

                {/* Game Moves expansion list */}
                {board.moves && board.moves.length > 0 && (
                  <div className="mt-5 p-4 bg-black/45 rounded-xl border border-white/5">
                    <p className="text-[9px] uppercase font-bold text-gray-500 tracking-widest mb-2 flex items-center">
                      <BookOpen className="w-3.5 h-3.5 mr-1 text-emerald-400" /> Game moves log ({board.moves.length})
                    </p>
                    <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-gray-300">
                      {board.moves.map((mv, i) => {
                        const isWhiteMove = i % 2 === 0;
                        const moveNo = Math.floor(i / 2) + 1;
                        return (
                          <span key={i} className="px-1 py-0.5 rounded bg-white/5">
                            {isWhiteMove ? `${moveNo}. ` : ""}{mv}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Footer deep-link */}
                <div className="mt-4 pt-3 border-t border-white/5 flex justify-end">
                  <a
                    href={board.lichessGameUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition"
                  >
                    <span>Analyze board on Lichess</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}

      {/* TAB C: TIMELINE SCRUBBER */}
      {activeTab === "timeline" && (
        <div className="space-y-6 animate-fade-in max-w-xl mx-auto">
          <GlassCard className="p-6 bg-neutral-900/40 border-white/5">
            <h4 className="text-sm font-black uppercase text-emerald-400 tracking-wider mb-6">Match Milestone Timeline</h4>

            <div className="relative border-l border-white/10 pl-6 ml-3 space-y-8">
              {match.timeline.map((event) => {
                let colorClass = "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]";
                if (event.type === "board_finish") {
                  colorClass = "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]";
                } else if (event.type === "checkpoint") {
                  colorClass = "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]";
                }

                return (
                  <div key={event.id} className="relative">
                    {/* Circle bullet node */}
                    <span className={`absolute -left-[31px] top-1.5 w-3 h-3 rounded-full flex items-center justify-center ${colorClass}`}></span>

                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-[10px] font-extrabold uppercase tracking-widest text-gray-500 font-mono">
                        <span>Time: {event.time} CAT</span>
                        <span className="bg-white/5 text-emerald-400 py-0.5 px-2 rounded">
                          SCORE: {event.scoreState}
                        </span>
                      </div>
                      <h5 className="text-sm font-bold text-white tracking-tight leading-snug">
                        {event.title}
                      </h5>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>
      )}

      {/* TAB D: STATISTICS */}
      {activeTab === "statistics" && (
        <div className="space-y-6 animate-fade-in">
          <GlassCard className="p-6 bg-neutral-900/40 border-white/5 space-y-8">
            <h4 className="text-sm font-black uppercase text-emerald-400 tracking-wider">Comparative Match Statistics</h4>

            {/* 1. Bar Stat: Boards Won */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold font-mono">
                <span className="text-white">Knights: {match.statistics.homeWins} wins</span>
                <span className="text-gray-500 uppercase tracking-wider">Game Wins</span>
                <span className="text-white">{match.statistics.awayWins} wins: Kings</span>
              </div>
              <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden flex">
                <div
                  className="bg-emerald-500 h-full transition-all duration-500"
                  style={{ width: `${(match.statistics.homeWins / (match.statistics.homeWins + match.statistics.awayWins || 1)) * 100}%` }}
                ></div>
                <div
                  className="bg-amber-500 h-full transition-all duration-500 flex-1"
                ></div>
              </div>
            </div>

            {/* 2. Bar Stat: Average ELO Rating */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold font-mono">
                <span className="text-white">2301 ELO</span>
                <span className="text-gray-500 uppercase tracking-wider">Average Rating</span>
                <span className="text-white">2295 ELO</span>
              </div>
              <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden flex">
                <div
                  className="bg-emerald-500 h-full transition-all duration-500"
                  style={{ width: "50.5%" }}
                ></div>
                <div
                  className="bg-amber-500 h-full transition-all duration-500"
                  style={{ width: "49.5%" }}
                ></div>
              </div>
            </div>

            {/* 3. Stat Card Gauges */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-2 text-center">
                <p className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Tactical Precision Estimate</p>
                <p className="text-3xl font-black text-cyan-400 font-mono">94.2%</p>
                <p className="text-xs text-gray-400">Based on Lichess stockfish evaluation of past finished boards.</p>
              </div>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-2 text-center">
                <p className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Endgame Accuracy</p>
                <p className="text-3xl font-black text-amber-400 font-mono">91.8%</p>
                <p className="text-xs text-gray-400">Representing conversion metrics of rook and pawn play.</p>
              </div>
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
