export interface Track {
  id: string;
  title: string;
  artistId: string;
  artistName: string;
  albumTitle: string;
  duration: string; // e.g. "2:45"
  coverUrl: string; // generated / custom cover art design
  bpm: number;
  style: "cyberpunk" | "synthwave" | "vaporwave" | "hyperpop" | "ambient";
  visualizerPreset: "matrix" | "plasma" | "neonWave" | "retroBars";
}

export interface UpcomingEvent {
  id: string;
  artistId: string;
  artistName: string;
  city: string;
  venue: string;
  date: string;
  time: string;
  ticketPrice: number;
  totalSeats: number;
  seatsBooked: number;
  soldOut: boolean;
}

export interface Artist {
  id: string;
  name: string;
  avatar: string;
  coverImage: string;
  bio: string;
  genre: string;
  tags: string[];
  subscribers: number;
  popularTracks: Track[];
  albums: {
    id: string;
    title: string;
    cover: string;
    year: number;
    tracksCount: number;
  }[];
  events: UpcomingEvent[];
}

export interface Comment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  timestamp: string;
  isArtist?: boolean;
}

export interface CommunityPost {
  id: string;
  author: string;
  avatar: string;
  role: "fan" | "artist" | "moderator";
  text: string;
  timestamp: string;
  likes: number;
  hasLiked?: boolean;
  comments: Comment[];
  artistReplied?: boolean;
}

export interface RecommendationRequest {
  mood: string;
  tempo: string;
  sonicStyle: string;
  duration: number; // minutes
}

export interface RecommendationResult {
  title: string;
  bpm: number;
  artistName: string;
  description: string;
  matchScore: number;
  synthsUsed: string[];
}
