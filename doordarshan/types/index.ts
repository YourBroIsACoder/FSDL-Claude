// ─── Show / Content Types ───────────────────────────────────────────────────

export interface Show {
  id: string;
  slug: string;
  title: string;
  genre: string;
  year: number;
  seasons?: number;
  rating?: string;
  description: string;
  coverImage: string;
  archiveId?: string;
  language?: string;
  tag?: string;
}

export interface Episode {
  id: string;
  showId: string;
  season: number;
  episode: number;
  title: string;
  description: string;
  airDate: string;
  thumbnail: string;
}

export interface CastMember {
  id: string;
  name: string;
  role: string;
  photo: string;
}

// ─── Channel / Live TV Types ─────────────────────────────────────────────────

export interface Channel {
  id: number;
  number: string;
  name: string;
  currentProgram: string;
  thumbnail: string;
}

export interface TvGuideItem {
  time: string;
  period: "AM" | "PM";
  title: string;
  description: string;
  isLive?: boolean;
}

// ─── Navigation Types ────────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
  active?: boolean;
}

// ─── Regional Content ────────────────────────────────────────────────────────

export interface RegionalItem {
  channel: string;
  title: string;
  description: string;
  timeAgo: string;
  image: string;
}

// ─── Classic Reel ────────────────────────────────────────────────────────────

export interface ClassicReel {
  id: string;
  title: string;
  thumbnail: string;
  isRecording?: boolean;
}
