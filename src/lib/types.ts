import type { Record } from "pocketbase";

export type Book = {
  id: string;
  title: string;
  author: string;
  coverImageUrl: string;
  synopsis: string;
  genre: string;
  durationMinutes: number;
  rating: number;
};

export type UserProgress = {
  id: string; // PocketBase record ID
  book?: Book;
  progressPercent: number;
  lastPositionSeconds: number;
};

export type Badge = {
  id: string;
  name: string;
  iconUrl: string;
};

export type Challenge = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  requiredBooks: string[];
  badge: Badge;
};

export type Run = {
  date: string,
  distance: number,
  startedAt?: string,
  endedAt?: string,
}

export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  weight_kg?: number;
  height_cm?: number;
  stats: {
    booksFinished: number;
    booksInProgress: number;
    totalKilometers: number;
    totalHours: number;
    avgPace: string;
  };
  badges: Badge[];
  runHistory: Run[];
  progress: UserProgress[];
};


export type AuthModel = Record | null | undefined;
