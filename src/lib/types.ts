export type Book = {
  id: string;
  title: string;
  author: string;
  coverImageId: string;
  synopsis: string;
  genre: string;
  durationMinutes: number;
  rating: number;
};

export type UserProgress = {
  bookId: string;
  progressPercent: number;
  lastPositionSeconds: number;
};

export type Challenge = {
  id: string;
  title: string;
  description: string;
  imageId: string;
  requiredBooks: string[];
  badgeId: string;
};

export type Badge = {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
};

export type User = {
  name: string;
  avatarImageId: string;
  stats: {
    booksFinished: number;
    totalKilometers: number;
    totalHours: number;
    avgPace: string;
  };
  badges: string[];
  runHistory: { date: string, distance: number }[];
};
