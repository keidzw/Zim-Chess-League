import React, { useState, useEffect } from "react";
import { ArrowUpDown, ChevronUp, ChevronDown, Award, HelpCircle, ShieldAlert } from "lucide-react";
import GlassCard from "../ui/GlassCard";
import { TableShimmer } from "../ui/Shimmer";
import { Team } from "../../types";

interface LeaguePageProps {
  onNavigate: (page: string, params?: any) => void;
}

type SortField = "position" | "name" | "played" | "won" | "draw" | "lost" | "gf" | "ga" | "gd" | "points";
type SortDirection = "asc" | "desc";

export default function LeaguePage({ onNavigate }: LeaguePageProps) {
  const [loading, setLoading] = useState(true);
  const [teams, setTeams] = useState<Team[]>([]);
  const [sortField, setSortField] = useState<SortField>("position");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  useEffect(() => {
    async function fetchStandings() {
      try {
        setLoading(true);
        const res = await fetch("/api/teams");
        const data: Team[] = await res.json();
        setTeams(data);
      } catch (error) {
        console.error("Standings load failed:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchStandings();
  }, []);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      // default sorting is desc for stats, asc for rank/name
      setSortDirection(field === "position" || field === "name" ? "asc" : "desc");
    }
  };

  const sortedTeams = [...teams].sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];

    if (typeof valA === "string" && typeof valB === "string") {
      return sortDirection === "asc"
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA);
    } else if (typeof valA === "number" && typeof valB === "number") {
      return sortDirection === "asc" ? valA - valB : valB - valA;
    }
    return 0;
  });

  const renderSortIndicator = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-3.5 h-3.5 text-gray-500 opacity-40 ml-1.5" />;
    }
    return sortDirection === "asc" ? (
      <ChevronUp className="w-3.5 h-3.5 text-emerald-400 ml-1.5" />
    ) : (
      <ChevronDown className="w-3.5 h-3.5 text-emerald-400 ml-1.5" />
    );
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight flex items-center">
            <Award className="w-6 h-6 mr-2 text-emerald-400" /> League Standings
          </h2>
          <p className="text-xs text-gray-400">
            Official Zimbabwe Chess League (ZCL) Season 4 League Table
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-xl font-mono text-[10px] text-gray-400">
          <HelpCircle className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
          <span>Point System: 3 Pts Win, 1 Pt Draw, 0 Pts Loss (Board points split)</span>
        </div>
      </div>

      {loading ? (
        <GlassCard className="p-6">
          <TableShimmer />
        </GlassCard>
      ) : teams.length === 0 ? (
        <GlassCard className="p-12 text-center text-gray-400">
          <ShieldAlert className="w-12 h-12 mx-auto mb-4 text-amber-500 opacity-40" />
          <p className="font-semibold text-white">No Standings Data</p>
          <p className="text-xs text-gray-500 mt-1">Please seed or update matches to see league standings.</p>
        </GlassCard>
      ) : (
        <GlassCard className="p-1 bg-neutral-900/60 border-white/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              {/* Sticky Table Header */}
              <thead className="bg-neutral-950 sticky top-0 z-10 border-b border-white/10">
                <tr className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                  <th
                    onClick={() => handleSort("position")}
                    className="py-4 pl-4 cursor-pointer hover:bg-white/5 select-none transition min-w-[50px]"
                  >
                    <div className="flex items-center">
                      Pos {renderSortIndicator("position")}
                    </div>
                  </th>
                  <th
                    onClick={() => handleSort("name")}
                    className="py-4 cursor-pointer hover:bg-white/5 select-none transition min-w-[180px]"
                  >
                    <div className="flex items-center">
                      Club {renderSortIndicator("name")}
                    </div>
                  </th>
                  <th
                    onClick={() => handleSort("played")}
                    className="py-4 text-center cursor-pointer hover:bg-white/5 select-none transition w-16"
                  >
                    <div className="flex items-center justify-center">
                      Pl {renderSortIndicator("played")}
                    </div>
                  </th>
                  <th
                    onClick={() => handleSort("won")}
                    className="py-4 text-center cursor-pointer hover:bg-white/5 select-none transition w-16"
                  >
                    <div className="flex items-center justify-center">
                      W {renderSortIndicator("won")}
                    </div>
                  </th>
                  <th
                    onClick={() => handleSort("draw")}
                    className="py-4 text-center cursor-pointer hover:bg-white/5 select-none transition w-16"
                  >
                    <div className="flex items-center justify-center">
                      D {renderSortIndicator("draw")}
                    </div>
                  </th>
                  <th
                    onClick={() => handleSort("lost")}
                    className="py-4 text-center cursor-pointer hover:bg-white/5 select-none transition w-16"
                  >
                    <div className="flex items-center justify-center">
                      L {renderSortIndicator("lost")}
                    </div>
                  </th>
                  <th
                    onClick={() => handleSort("gf")}
                    className="py-4 text-center cursor-pointer hover:bg-white/5 select-none transition w-20"
                  >
                    <div className="flex items-center justify-center">
                      GF {renderSortIndicator("gf")}
                    </div>
                  </th>
                  <th
                    onClick={() => handleSort("ga")}
                    className="py-4 text-center cursor-pointer hover:bg-white/5 select-none transition w-20"
                  >
                    <div className="flex items-center justify-center">
                      GA {renderSortIndicator("ga")}
                    </div>
                  </th>
                  <th
                    onClick={() => handleSort("gd")}
                    className="py-4 text-center cursor-pointer hover:bg-white/5 select-none transition w-20"
                  >
                    <div className="flex items-center justify-center">
                      GD {renderSortIndicator("gd")}
                    </div>
                  </th>
                  <th className="py-4 text-center w-36">Last 5 Games</th>
                  <th
                    onClick={() => handleSort("points")}
                    className="py-4 text-center pr-4 cursor-pointer hover:bg-white/5 select-none transition w-20"
                  >
                    <div className="flex items-center justify-center">
                      Pts {renderSortIndicator("points")}
                    </div>
                  </th>
                </tr>
              </thead>

              {/* Table Rows */}
              <tbody className="divide-y divide-white/5 font-mono text-xs text-white">
                {sortedTeams.map((team, idx) => {
                  const isTopSlot = team.position <= 3;
                  const isBottomRelegation = team.position >= 7;

                  return (
                    <tr
                      key={team.id}
                      onClick={() => onNavigate("club-profile", { teamId: team.id })}
                      className="hover:bg-white/5 cursor-pointer transition"
                    >
                      {/* Rank with qualification borders */}
                      <td className="py-3.5 pl-4 flex items-center space-x-2">
                        <span
                          className={`w-1.5 h-6 rounded-full block ${
                            isTopSlot
                              ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
                              : isBottomRelegation
                              ? "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"
                              : "bg-transparent"
                          }`}
                        ></span>
                        <span className="font-extrabold text-sm tabular-nums">{team.position}</span>
                      </td>

                      {/* Club Name & Logo */}
                      <td className="py-3.5 font-sans font-bold">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{team.logo}</span>
                          <div>
                            <p className="text-sm font-black text-white hover:text-emerald-400 transition leading-tight">
                              {team.name}
                            </p>
                            <p className="text-[10px] text-gray-500 font-medium leading-none mt-1">
                              {team.city} HQ
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Played, Wins, Draws, Losses */}
                      <td className="py-3.5 text-center text-gray-300 font-semibold tabular-nums">{team.played}</td>
                      <td className="py-3.5 text-center text-gray-400 tabular-nums">{team.won}</td>
                      <td className="py-3.5 text-center text-gray-400 tabular-nums">{team.draw}</td>
                      <td className="py-3.5 text-center text-gray-400 tabular-nums">{team.lost}</td>

                      {/* Board scores GF, GA, GD */}
                      <td className="py-3.5 text-center text-emerald-400 font-bold tabular-nums">
                        {team.gf.toFixed(1)}
                      </td>
                      <td className="py-3.5 text-center text-red-400/90 tabular-nums">
                        {team.ga.toFixed(1)}
                      </td>
                      <td className={`py-3.5 text-center font-bold tabular-nums ${
                        team.gd > 0 ? "text-emerald-400" : team.gd < 0 ? "text-red-400" : "text-gray-400"
                      }`}>
                        {team.gd > 0 ? `+${team.gd.toFixed(1)}` : team.gd.toFixed(1)}
                      </td>

                      {/* Form Dots */}
                      <td className="py-3.5 text-center" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-center space-x-1.5">
                          {team.form.map((f, i) => (
                            <span
                              key={i}
                              title={f === "W" ? "Won Match" : f === "D" ? "Drawn Match" : "Lost Match"}
                              className={`w-5 h-5 rounded-full flex items-center justify-center font-sans text-[9px] font-black tracking-tighter ${
                                f === "W"
                                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/20"
                                  : f === "D"
                                  ? "bg-slate-500/20 text-slate-300 border border-slate-500/20"
                                  : "bg-red-500/20 text-red-400 border border-red-500/20"
                              }`}
                            >
                              {f}
                            </span>
                          ))}
                        </div>
                      </td>

                      {/* Points column */}
                      <td className="py-3.5 text-center font-black text-amber-400 text-sm pr-4 tabular-nums">
                        {team.points}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Qualification Legend */}
          <div className="bg-neutral-950 p-4 border-t border-white/5 flex flex-wrap items-center gap-6 text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded"></span>
              <span>Lichess Grand Championship Qualification</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 bg-red-500 rounded"></span>
              <span>Relegation Playoff danger zone</span>
            </div>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
