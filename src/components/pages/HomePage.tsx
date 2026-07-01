import React, { useState, useEffect } from "react";
import { Play, Calendar, Users, Newspaper, ChevronRight, Star, ExternalLink, Activity, Trophy } from "lucide-react";
import GlassCard from "../ui/GlassCard";
import { Shimmer, MatchShimmer } from "../ui/Shimmer";
import { Team, Player, Fixture, NewsArticle } from "../../types";

interface HomePageProps {
  onNavigate: (page: string, params?: any) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [loading, setLoading] = useState(true);
  const [liveMatch, setLiveMatch] = useState<Fixture | null>(null);
  const [topTeams, setTopTeams] = useState<Team[]>([]);
  const [upcomingMatches, setUpcomingMatches] = useState<Fixture[]>([]);
  const [topPlayers, setTopPlayers] = useState<Player[]>([]);
  const [news, setNews] = useState<NewsArticle[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        // Fetch all elements in parallel
        const [teamsRes, fixturesRes, playersRes, newsRes] = await Promise.all([
          fetch("/api/teams"),
          fetch("/api/fixtures"),
          fetch("/api/players?sortBy=rating"),
          fetch("/api/news"),
        ]);

        const teams: Team[] = await teamsRes.json();
        const fixtures: Fixture[] = await fixturesRes.json();
        const players: Player[] = await playersRes.json();
        const newsData: NewsArticle[] = await newsRes.json();

        // Separate live matches vs upcoming
        const live = fixtures.find((f) => f.status === "Live");
        const upcoming = fixtures.filter((f) => f.status === "Scheduled").slice(0, 4);

        setLiveMatch(live || fixtures[0]); // fallback to first match
        setTopTeams(teams.slice(0, 5));
        setUpcomingMatches(upcoming);
        setTopPlayers(players.slice(0, 5));
        setNews(newsData);
      } catch (error) {
        console.error("Error loading homepage data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-40 rounded-3xl bg-neutral-900 animate-pulse p-6 flex flex-col justify-end">
          <Shimmer className="h-6 w-32 mb-2" />
          <Shimmer className="h-10 w-64" />
        </div>
        <MatchShimmer />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* 1. HERO BANNER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-neutral-950 to-neutral-950 border border-white/10 p-6 md:p-8 shadow-xl">
        {/* Abstract shapes for Liquid Glass backdrop */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-1/3 w-60 h-60 bg-amber-500/5 rounded-full blur-3xl"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider">
              <Activity className="w-3 h-3 animate-pulse" /> Live Competition
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              Mhoroi, Knowledge! <span className="text-emerald-400">Welcome Back</span>
            </h2>
            <p className="text-sm text-gray-400 max-w-lg">
              Zimbabwe's official online chess league Season 4 is currently on Matchday 5. Follow live board updates, matches, and standings directly linked from Lichess.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <GlassCard className="p-4 flex flex-col items-center justify-center text-center min-w-[100px] border-white/5 bg-white/5">
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Round</span>
              <span className="text-2xl font-black text-amber-400 font-mono">05/14</span>
            </GlassCard>
            <GlassCard className="p-4 flex flex-col items-center justify-center text-center min-w-[100px] border-white/5 bg-white/5">
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Active Board</span>
              <span className="text-2xl font-black text-emerald-400 font-mono">LIVE</span>
            </GlassCard>
          </div>
        </div>
      </div>

      {/* 2. CROWN JEWEL: LARGE LIVE MATCH CARD */}
      {liveMatch && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs uppercase font-extrabold tracking-widest text-emerald-400 flex items-center">
              <Activity className="w-4 h-4 mr-1.5 text-emerald-400 animate-pulse" /> Live Now • Feature Derby
            </h3>
            <button
              onClick={() => onNavigate("match-centre", { matchId: liveMatch.id })}
              className="text-xs font-bold text-gray-400 hover:text-white flex items-center space-x-1 transition"
            >
              <span>View Match Centre</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <GlassCard
            onClick={() => onNavigate("match-centre", { matchId: liveMatch.id })}
            hoverable
            className="p-6 md:p-8 bg-gradient-to-br from-neutral-900/90 to-black/90 border-emerald-500/20 relative"
          >
            {/* Live pulsating corner marker */}
            <div className="absolute top-4 right-4 flex items-center space-x-2 bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="font-mono text-[10px] font-extrabold text-emerald-400 uppercase tracking-wider">LIVE STREAM</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-6 md:gap-4 text-center mt-4">
              {/* Home Team */}
              <div className="flex flex-col items-center space-y-3">
                <span className="text-5xl">{liveMatch.homeTeamLogo}</span>
                <div>
                  <h4 className="text-lg font-black text-white">{liveMatch.homeTeamName}</h4>
                  <p className="text-xs text-gray-400">Harare HQ</p>
                </div>
              </div>

              {/* Score and status */}
              <div className="flex flex-col items-center space-y-2">
                <p className="text-xs uppercase tracking-widest font-extrabold text-amber-400">Board Points</p>
                <div className="flex items-center justify-center space-x-4">
                  <span className="text-5xl font-black text-white font-mono tracking-tighter tabular-nums">
                    {liveMatch.homeScore.toFixed(1)}
                  </span>
                  <span className="text-2xl font-black text-gray-600">:</span>
                  <span className="text-5xl font-black text-white font-mono tracking-tighter tabular-nums">
                    {liveMatch.awayScore.toFixed(1)}
                  </span>
                </div>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[10px] font-extrabold text-emerald-400 tracking-wide uppercase mt-1">
                  6 Boards Running
                </div>
              </div>

              {/* Away Team */}
              <div className="flex flex-col items-center space-y-3">
                <span className="text-5xl">{liveMatch.awayTeamLogo}</span>
                <div>
                  <h4 className="text-lg font-black text-white">{liveMatch.awayTeamName}</h4>
                  <p className="text-xs text-gray-400">Bulawayo HQ</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center space-x-2 text-xs text-gray-400">
                <Calendar className="w-4 h-4 text-emerald-400" />
                <span>ZCL El Clásico Matchday 5</span>
              </div>
              <a
                href={liveMatch.lichessRoomUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center space-x-1.5 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-extrabold text-xs rounded-xl shadow-md transition transform hover:scale-[1.02] active:scale-95"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Open on Lichess</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </GlassCard>
        </section>
      )}

      {/* 3. MIDDLE SECTION: LEAGUE MINI TABLE & TOP PLAYERS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top 5 League Standings */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs uppercase font-extrabold tracking-widest text-amber-400 flex items-center">
              <Trophy className="w-4 h-4 mr-1.5 text-amber-400" /> Top 5 standings
            </h3>
            <button
              onClick={() => onNavigate("league")}
              className="text-xs font-bold text-gray-400 hover:text-white flex items-center space-x-1 transition"
            >
              <span>Full League Table</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <GlassCard className="p-4 bg-neutral-900/60 border-white/5">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-[10px] uppercase font-bold text-gray-500 tracking-wider">
                    <th className="pb-3 pl-2">Rank</th>
                    <th className="pb-3">Club</th>
                    <th className="pb-3 text-center">P</th>
                    <th className="pb-3 text-center">W-D-L</th>
                    <th className="pb-3 text-center">BP</th>
                    <th className="pb-3 text-center pr-2">Pts</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-mono text-xs text-white">
                  {topTeams.map((team, idx) => (
                    <tr
                      key={team.id}
                      onClick={() => onNavigate("club-profile", { teamId: team.id })}
                      className="hover:bg-white/5 cursor-pointer transition"
                    >
                      <td className="py-3 pl-2">
                        <span className={`inline-flex w-5 h-5 items-center justify-center rounded-full font-bold text-[10px] ${
                          idx === 0
                            ? "bg-amber-500/20 text-amber-400"
                            : idx === 1
                            ? "bg-slate-300/20 text-slate-300"
                            : idx === 2
                            ? "bg-amber-700/20 text-amber-700"
                            : "text-gray-400"
                        }`}>
                          {team.position}
                        </span>
                      </td>
                      <td className="py-3 font-sans font-bold flex items-center space-x-2">
                        <span>{team.logo}</span>
                        <span className="truncate max-w-[120px]">{team.name}</span>
                      </td>
                      <td className="py-3 text-center text-gray-400 tabular-nums">{team.played}</td>
                      <td className="py-3 text-center text-gray-400 tabular-nums">
                        {team.won}-{team.draw}-{team.lost}
                      </td>
                      <td className="py-3 text-center text-emerald-400 tabular-nums">{team.gf.toFixed(1)}</td>
                      <td className="py-3 text-center font-black text-amber-400 pr-2 tabular-nums">{team.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </section>

        {/* Top 5 Rated Players */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs uppercase font-extrabold tracking-widest text-emerald-400 flex items-center">
              <Star className="w-4 h-4 mr-1.5 text-emerald-400" /> Star players
            </h3>
            <button
              onClick={() => onNavigate("profile")} // opens players board
              className="text-xs font-bold text-gray-400 hover:text-white flex items-center space-x-1 transition"
            >
              <span>All Players</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <GlassCard className="p-4 bg-neutral-900/60 border-white/5 space-y-3.5">
            {topPlayers.map((player, idx) => (
              <div
                key={player.id}
                onClick={() => onNavigate("player-profile", { playerId: player.id })}
                className="flex items-center justify-between p-2 hover:bg-white/5 rounded-xl cursor-pointer transition"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-xs">
                    {player.avatar}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white leading-tight">{player.name}</h4>
                    <p className="text-[10px] text-gray-400 font-mono mt-0.5">
                      @{player.username} • Board {player.board}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-right">
                  <div>
                    <p className="text-xs font-mono font-bold text-amber-400 tabular-nums">{player.rating} ELO</p>
                    <p className="text-[9px] text-emerald-400 font-bold tracking-wide uppercase mt-0.5 font-mono">
                      {player.seasonPts} PTS
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                </div>
              </div>
            ))}
          </GlassCard>
        </section>
      </div>

      {/* 4. HORIZONTAL CAROUSEL: UPCOMING MATCHES */}
      <section className="space-y-3">
        <h3 className="text-xs uppercase font-extrabold tracking-widest text-gray-400 flex items-center">
          <Calendar className="w-4 h-4 mr-1.5 text-gray-400" /> Scheduled Matchday 6 Fixtures
        </h3>

        <div className="flex overflow-x-auto pb-4 gap-4 scrollbar-thin snap-x">
          {upcomingMatches.map((match) => (
            <GlassCard
              key={match.id}
              onClick={() => onNavigate("match-centre", { matchId: match.id })}
              hoverable
              className="flex-shrink-0 w-80 p-5 bg-neutral-900/40 border-white/5 snap-start space-y-4"
            >
              <div className="flex justify-between items-center text-[10px] uppercase font-extrabold tracking-widest text-amber-400">
                <span>Matchday {match.matchday}</span>
                <span className="bg-white/10 px-2 py-0.5 rounded text-white">{match.time}</span>
              </div>

              <div className="flex justify-between items-center py-2">
                <div className="flex flex-col items-center space-y-1 w-24 text-center">
                  <span className="text-3xl">{match.homeTeamLogo}</span>
                  <span className="text-xs font-black text-white truncate max-w-full">{match.homeTeamName}</span>
                </div>

                <div className="flex flex-col items-center justify-center font-mono">
                  <span className="text-xs font-bold text-gray-500">vs</span>
                  <span className="text-[10px] text-emerald-400 font-semibold mt-1">Lichess Study</span>
                </div>

                <div className="flex flex-col items-center space-y-1 w-24 text-center">
                  <span className="text-3xl">{match.awayTeamLogo}</span>
                  <span className="text-xs font-black text-white truncate max-w-full">{match.awayTeamName}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-gray-400 font-mono">
                <span>{match.date}</span>
                <span className="text-emerald-400 font-bold hover:underline cursor-pointer flex items-center">
                  Details <ChevronRight className="w-3 h-3 ml-0.5" />
                </span>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* 5. EDITORIALS: NEWS & ANALYSIS DECK */}
      <section className="space-y-4">
        <h3 className="text-xs uppercase font-extrabold tracking-widest text-cyan-400 flex items-center">
          <Newspaper className="w-4 h-4 mr-1.5 text-cyan-400" /> Latest League News
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {news.map((article) => (
            <GlassCard
              key={article.id}
              onClick={() => onNavigate("news-article", { newsId: article.id })}
              hoverable
              className="bg-neutral-900/40 border-white/5 flex flex-col justify-between"
            >
              <div className="p-5 space-y-3">
                <div className="flex justify-between items-center text-[10px] font-extrabold uppercase tracking-widest text-cyan-400">
                  <span>{article.category}</span>
                  <span className="text-gray-500 font-mono">{article.readTime}</span>
                </div>

                <h4 className="text-base font-bold text-white tracking-tight leading-snug hover:text-cyan-300 transition">
                  {article.title}
                </h4>

                <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">
                  {article.summary}
                </p>
              </div>

              <div className="px-5 py-4 bg-white/5 border-t border-white/5 flex justify-between items-center text-xs text-gray-400 font-mono">
                <span>By {article.author}</span>
                <span className="text-cyan-400 font-bold flex items-center">
                  Read <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                </span>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
}
