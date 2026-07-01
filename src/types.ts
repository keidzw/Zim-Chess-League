export interface Season {
  year: string;
  seasonNumber: string;
  currentMatchday: number;
  totalMatchdays: number;
  status: string;
  startDate: string;
  endDate: string;
  liveMatchday: number;
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
  city: string;
  logo: string;
  position: number;
  points: number;
  played: number;
  won: number;
  draw: number;
  lost: number;
  gf: number;
  ga: number;
  gd: number;
  form: string[];
  founded: number;
  history: string;
  color: string;
}

export interface TeamDetail extends Team {
  players: Player[];
  fixtures: Fixture[];
}

export interface Player {
  id: string;
  name: string;
  username: string;
  clubId: string;
  rating: number;
  board: number;
  seasonPts: number;
  played: number;
  won: number;
  draw: number;
  lost: number;
  streak: string;
  accuracy: string;
  opening: string;
  avatar: string;
  achievements: {
    title: string;
    icon: string;
    description: string;
  }[];
  clubName?: string;
  clubLogo?: string;
  clubColor?: string;
}

export interface PlayerDetail extends Player {
  recentMatches: {
    matchId: string;
    date: string;
    matchday: number;
    opponentName: string;
    opponentLogo: string;
    homeScore: number;
    awayScore: number;
    isHome: boolean;
  }[];
}

export interface Board {
  boardNumber: number;
  homePlayerId: string;
  homePlayerName: string;
  homePlayerRating: number;
  awayPlayerId: string;
  awayPlayerName: string;
  awayPlayerRating: number;
  result: string | null;
  status: "Live" | "Finished" | "Scheduled";
  moves: string[];
  lichessGameUrl: string;
}

export interface Fixture {
  id: string;
  matchday: number;
  homeTeamId: string;
  awayTeamId: string;
  status: "Live" | "Finished" | "Scheduled";
  homeScore: number;
  awayScore: number;
  date: string;
  time: string;
  lichessRoomUrl: string;
  homeTeamName?: string;
  homeTeamLogo?: string;
  homeTeamColor?: string;
  awayTeamName?: string;
  awayTeamLogo?: string;
  awayTeamColor?: string;
  boards?: Board[];
}

export interface FixtureDetail extends Fixture {
  boards: Board[];
  timeline: MatchEvent[];
  statistics: {
    totalBoards: number;
    completedBoards: number;
    homeWins: number;
    awayWins: number;
    draws: number;
    averageRatingHome: number;
    averageRatingAway: number;
    accuracyEstimate: string;
  };
}

export interface MatchEvent {
  id: string;
  matchId: string;
  time: string;
  type: "match_start" | "board_finish" | "match_finish" | "checkpoint";
  title: string;
  description: string;
  boardNumber: number | null;
  scoreState: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  author: string;
  imageUrl: string;
  category: string;
  readTime: string;
}

export interface SearchResults {
  players: {
    id: string;
    name: string;
    username: string;
    rating: number;
    category: "Player";
    clubName: string;
    clubLogo: string;
  }[];
  teams: {
    id: string;
    name: string;
    city: string;
    logo: string;
    category: "Club";
  }[];
  news: {
    id: string;
    title: string;
    summary: string;
    category: "News";
  }[];
}
