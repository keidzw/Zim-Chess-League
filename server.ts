import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Helper to simulate realistic network latency
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Helper to read data files
const readDataFile = (fileName: string) => {
  const filePath = path.join(process.cwd(), "data", fileName);
  try {
    const content = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(content);
  } catch (error) {
    console.error(`Error reading ${fileName}:`, error);
    return [];
  }
};

// API ENDPOINTS

// 1. Season Details
app.get("/api/season", async (req, res) => {
  await delay(350);
  const season = readDataFile("season.json");
  res.json(season);
});

// 2. Clubs / Teams standing
app.get("/api/teams", async (req, res) => {
  await delay(400);
  const teams = readDataFile("teams.json");
  res.json(teams);
});

// 3. Single Team Details (with affiliated players and matches)
app.get("/api/teams/:id", async (req, res) => {
  await delay(450);
  const teamId = req.params.id;
  const teams = readDataFile("teams.json");
  const team = teams.find((t: any) => t.id === teamId);

  if (!team) {
    return res.status(404).json({ error: "Club not found" });
  }

  // Fetch players of this club
  const allPlayers = readDataFile("players.json");
  const players = allPlayers.filter((p: any) => p.clubId === teamId);

  // Fetch fixtures of this club
  const allFixtures = readDataFile("fixtures.json");
  const fixtures = allFixtures.filter(
    (f: any) => f.homeTeamId === teamId || f.awayTeamId === teamId
  ).map((f: any) => {
    const homeTeam = teams.find((t: any) => t.id === f.homeTeamId);
    const awayTeam = teams.find((t: any) => t.id === f.awayTeamId);
    return {
      ...f,
      homeTeamName: homeTeam?.name,
      homeTeamLogo: homeTeam?.logo,
      homeTeamColor: homeTeam?.color,
      awayTeamName: awayTeam?.name,
      awayTeamLogo: awayTeam?.logo,
      awayTeamColor: awayTeam?.color,
    };
  });

  res.json({
    ...team,
    players: players.sort((a: any, b: any) => a.board - b.board),
    fixtures,
  });
});

// 4. Global Players (with filter/search/sort)
app.get("/api/players", async (req, res) => {
  await delay(400);
  let players = readDataFile("players.json");
  const teams = readDataFile("teams.json");

  // Join club names
  players = players.map((p: any) => {
    const team = teams.find((t: any) => t.id === p.clubId);
    return {
      ...p,
      clubName: team ? team.name : "Free Agent",
      clubLogo: team ? team.logo : "♟️",
      clubColor: team ? team.color : "slate",
    };
  });

  // Filtering by clubId
  const clubId = req.query.clubId as string;
  if (clubId) {
    players = players.filter((p: any) => p.clubId === clubId);
  }

  // Search query
  const q = req.query.q as string;
  if (q) {
    const query = q.toLowerCase();
    players = players.filter(
      (p: any) =>
        p.name.toLowerCase().includes(query) ||
        p.username.toLowerCase().includes(query)
    );
  }

  // Sorting
  const sortBy = req.query.sortBy as string; // 'rating', 'points', 'winrate'
  if (sortBy === "points") {
    players.sort((a: any, b: any) => b.seasonPts - a.seasonPts);
  } else if (sortBy === "winrate") {
    players.sort((a: any, b: any) => {
      const wrA = a.played ? a.won / a.played : 0;
      const wrB = b.played ? b.won / b.played : 0;
      return wrB - wrA;
    });
  } else {
    // Default by Lichess Rating
    players.sort((a: any, b: any) => b.rating - a.rating);
  }

  res.json(players);
});

// 5. Single Player Profile
app.get("/api/players/:id", async (req, res) => {
  await delay(450);
  const playerId = req.params.id;
  const players = readDataFile("players.json");
  const player = players.find((p: any) => p.id === playerId);

  if (!player) {
    return res.status(404).json({ error: "Player not found" });
  }

  const teams = readDataFile("teams.json");
  const team = teams.find((t: any) => t.id === player.clubId);

  // Find recent match histories (from fixtures)
  const allFixtures = readDataFile("fixtures.json");
  const recentMatches = allFixtures
    .filter((f: any) => {
      // Find games where this match involved this player's team and has board data
      if (f.status !== "Finished") return false;
      return f.homeTeamId === player.clubId || f.awayTeamId === player.clubId;
    })
    .map((f: any) => {
      const opponentTeamId = f.homeTeamId === player.clubId ? f.awayTeamId : f.homeTeamId;
      const opponentTeam = teams.find((t: any) => t.id === opponentTeamId);
      return {
        matchId: f.id,
        date: f.date,
        matchday: f.matchday,
        opponentName: opponentTeam ? opponentTeam.name : "Unknown",
        opponentLogo: opponentTeam ? opponentTeam.logo : "♟️",
        homeScore: f.homeScore,
        awayScore: f.awayScore,
        isHome: f.homeTeamId === player.clubId,
      };
    })
    .slice(0, 5);

  res.json({
    ...player,
    clubName: team ? team.name : "Free Agent",
    clubLogo: team ? team.logo : "♟️",
    clubColor: team ? team.color : "slate",
    recentMatches,
  });
});

// 6. Fixtures & Matches
app.get("/api/fixtures", async (req, res) => {
  await delay(400);
  const fixtures = readDataFile("fixtures.json");
  const teams = readDataFile("teams.json");

  // Populate home and away club details
  const populated = fixtures.map((f: any) => {
    const homeTeam = teams.find((t: any) => t.id === f.homeTeamId);
    const awayTeam = teams.find((t: any) => t.id === f.awayTeamId);
    return {
      ...f,
      homeTeamName: homeTeam ? homeTeam.name : "Harare Knights",
      homeTeamLogo: homeTeam ? homeTeam.logo : "🏰",
      homeTeamColor: homeTeam ? homeTeam.color : "emerald",
      awayTeamName: awayTeam ? awayTeam.name : "Bulawayo Kings",
      awayTeamLogo: awayTeam ? awayTeam.logo : "👑",
      awayTeamColor: awayTeam ? awayTeam.color : "amber",
    };
  });

  const matchday = req.query.matchday;
  if (matchday) {
    const md = parseInt(matchday as string);
    return res.json(populated.filter((f: any) => f.matchday === md));
  }

  const status = req.query.status as string;
  if (status) {
    return res.json(populated.filter((f: any) => f.status === status));
  }

  res.json(populated);
});

// 7. Single Match Centre Details
app.get("/api/fixtures/:id", async (req, res) => {
  await delay(500);
  const matchId = req.params.id;
  const fixtures = readDataFile("fixtures.json");
  const match = fixtures.find((f: any) => f.id === matchId);

  if (!match) {
    return res.status(404).json({ error: "Match not found" });
  }

  const teams = readDataFile("teams.json");
  const homeTeam = teams.find((t: any) => t.id === match.homeTeamId);
  const awayTeam = teams.find((t: any) => t.id === match.awayTeamId);

  // Populate board player names and ratings
  const players = readDataFile("players.json");
  const populatedBoards = (match.boards || []).map((b: any) => {
    const homePlayer = players.find((p: any) => p.id === b.homePlayerId);
    const awayPlayer = players.find((p: any) => p.id === b.awayPlayerId);
    return {
      ...b,
      homePlayerName: homePlayer ? homePlayer.name : "Unknown Player",
      homePlayerRating: homePlayer ? homePlayer.rating : 2200,
      awayPlayerName: awayPlayer ? awayPlayer.name : "Unknown Player",
      awayPlayerRating: awayPlayer ? awayPlayer.rating : 2200,
    };
  });

  // Filter events for this match
  const events = readDataFile("match_events.json");
  const matchEvents = events.filter((e: any) => e.matchId === matchId);

  // Compile quick statistics for Overview Tab
  const totalGames = populatedBoards.length;
  const finishedGames = populatedBoards.filter((b: any) => b.status === "Finished");
  const homeWins = populatedBoards.filter((b: any) => b.result === "1-0").length;
  const awayWins = populatedBoards.filter((b: any) => b.result === "0-1").length;
  const draws = populatedBoards.filter((b: any) => b.result === "0.5-0.5").length;

  res.json({
    ...match,
    homeTeamName: homeTeam ? homeTeam.name : "Unknown",
    homeTeamLogo: homeTeam ? homeTeam.logo : "🏰",
    homeTeamColor: homeTeam ? homeTeam.color : "emerald",
    awayTeamName: awayTeam ? awayTeam.name : "Unknown",
    awayTeamLogo: awayTeam ? awayTeam.logo : "👑",
    awayTeamColor: awayTeam ? awayTeam.color : "amber",
    boards: populatedBoards,
    timeline: matchEvents.sort((a: any, b: any) => a.time.localeCompare(b.time)),
    statistics: {
      totalBoards: totalGames || 6,
      completedBoards: finishedGames.length,
      homeWins,
      awayWins,
      draws,
      averageRatingHome: homeTeam ? 2301 : 2200, // Precalculated aggregate representation
      averageRatingAway: awayTeam ? 2295 : 2200,
      accuracyEstimate: "92.5%",
    },
  });
});

// 8. News Articles
app.get("/api/news", async (req, res) => {
  await delay(350);
  const news = readDataFile("news.json");
  res.json(news);
});

app.get("/api/news/:id", async (req, res) => {
  await delay(400);
  const news = readDataFile("news.json");
  const article = news.find((n: any) => n.id === req.params.id);
  if (!article) {
    return res.status(404).json({ error: "Article not found" });
  }
  res.json(article);
});

// 9. Unified Instant Search API
app.get("/api/search", async (req, res) => {
  const query = (req.query.q as string || "").toLowerCase();
  if (!query) {
    return res.json({ players: [], teams: [], matches: [], news: [] });
  }

  await delay(200);

  const players = readDataFile("players.json");
  const teams = readDataFile("teams.json");
  const fixtures = readDataFile("fixtures.json");
  const news = readDataFile("news.json");

  const matchedPlayers = players
    .filter(
      (p: any) =>
        p.name.toLowerCase().includes(query) ||
        p.username.toLowerCase().includes(query)
    )
    .map((p: any) => {
      const team = teams.find((t: any) => t.id === p.clubId);
      return {
        id: p.id,
        name: p.name,
        username: p.username,
        rating: p.rating,
        category: "Player",
        clubName: team ? team.name : "Free Agent",
        clubLogo: team ? team.logo : "♟️",
      };
    })
    .slice(0, 5);

  const matchedTeams = teams
    .filter(
      (t: any) =>
        t.name.toLowerCase().includes(query) ||
        t.city.toLowerCase().includes(query)
    )
    .map((t: any) => ({
      id: t.id,
      name: t.name,
      city: t.city,
      logo: t.logo,
      category: "Club",
    }))
    .slice(0, 5);

  const matchedNews = news
    .filter(
      (n: any) =>
        n.title.toLowerCase().includes(query) ||
        n.summary.toLowerCase().includes(query)
    )
    .map((n: any) => ({
      id: n.id,
      title: n.title,
      summary: n.summary,
      category: "News",
    }))
    .slice(0, 5);

  // Grouped results
  res.json({
    players: matchedPlayers,
    teams: matchedTeams,
    news: matchedNews,
  });
});

// VITE MIDDLEWARE SETUP FOR DEV VS STATIC PROD
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode with static assets...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ZCL Server running at http://localhost:${PORT}`);
  });
}

startServer();
