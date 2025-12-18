import type { Book, UserProgress, Challenge, Badge, User } from './types';
import { Rocket, Sparkles, Sword, Brain, Award, Star } from 'lucide-react';

export const books: Book[] = [
  {
    id: '1',
    title: 'Dune',
    author: 'Frank Herbert',
    coverImageId: 'book-dune',
    synopsis: 'Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the "spice" melange, a drug capable of extending life and enhancing consciousness.',
    genre: 'Sci-Fi',
    durationMinutes: 1260,
    rating: 4.9,
  },
  {
    id: '2',
    title: 'Atomic Habits',
    author: 'James Clear',
    coverImageId: 'book-atomic-habits',
    synopsis: 'An easy and proven way to build good habits and break bad ones. James Clear, an expert on habit formation, reveals practical strategies that will teach you exactly how to form good habits, break bad ones, and master the tiny behaviors that lead to remarkable results.',
    genre: 'Self-Help',
    durationMinutes: 340,
    rating: 4.8,
  },
  {
    id: '3',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    coverImageId: 'book-project-hail-mary',
    synopsis: "Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself will perish. Except that right now, he doesn't know that. He can't even remember his own name, let alone the nature of his assignment or how to complete it.",
    genre: 'Sci-Fi',
    durationMinutes: 960,
    rating: 4.9,
  },
  {
    id: '4',
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    coverImageId: 'book-sapiens',
    synopsis: 'A groundbreaking narrative of humanity’s creation and evolution that explores the ways in which biology and history have defined us and enhanced our understanding of what it means to be "human."',
    genre: 'Non-Fiction',
    durationMinutes: 915,
    rating: 4.7,
  },
  {
    id: '5',
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    coverImageId: 'book-the-hobbit',
    synopsis: "A great modern classic and the prelude to The Lord of the Rings. Bilbo Baggins is a hobbit who enjoys a comfortable, unambitious life, rarely traveling any farther than his pantry or cellar. But his contentment is disturbed when the wizard Gandalf and a company of dwarves arrive on his doorstep.",
    genre: 'Fantasy',
    durationMinutes: 660,
    rating: 4.8,
  }
];

export const userProgress: UserProgress[] = [
  {
    bookId: '1',
    progressPercent: 45,
    lastPositionSeconds: 567 * 60,
  },
  {
    bookId: '2',
    progressPercent: 70,
    lastPositionSeconds: 238 * 60,
  },
];

export const badges: Badge[] = [
    { id: 'sci-fi-master', name: 'Sci-Fi Master', icon: Rocket },
    { id: 'growth-guru', name: 'Growth Guru', icon: Sparkles },
    { id: 'fantasy-explorer', name: 'Fantasy Explorer', icon: Sword },
    { id: 'first-run', name: 'First Run', icon: Award },
    { id: 'first-book', name: 'First Book', icon: Brain },
    { id: '100km-club', name: '100km Club', icon: Star },
];

export const challenges: Challenge[] = [
  {
    id: '1',
    title: 'Cosmic Runner',
    description: 'Journey through the stars by completing these epic sci-fi adventures.',
    imageId: 'challenge-sci-fi',
    requiredBooks: ['1', '3'],
    badgeId: 'sci-fi-master',
  },
  {
    id: '2',
    title: 'The Path to Growth',
    description: 'Improve your mind and body with these essential self-growth books.',
    imageId: 'challenge-self-growth',
    requiredBooks: ['2', '4'],
    badgeId: 'growth-guru',
  },
  {
    id: '3',
    title: 'Fantasy Journey',
    description: 'Explore magical worlds and epic tales on your runs.',
    imageId: 'challenge-fantasy',
    requiredBooks: ['5'],
    badgeId: 'fantasy-explorer',
  },
];

export const user: User = {
  name: 'Alex',
  avatarImageId: 'user-avatar',
  stats: {
    booksFinished: 2,
    totalKilometers: 154,
    totalHours: 14,
    avgPace: "5'34\"/km",
  },
  badges: ['first-run', 'first-book', '100km-club'],
  runHistory: [
    { date: '2024-07-01', distance: 5 }, { date: '2024-07-03', distance: 7 },
    { date: '2024-07-04', distance: 5 }, { date: '2024-07-06', distance: 10 },
    { date: '2024-07-08', distance: 5 }, { date: '2024-07-10', distance: 8 },
    { date: '2024-07-12', distance: 5 }, { date: '2024-07-14', distance: 12 },
    { date: '2024-07-15', distance: 5 }, { date: '2024-07-17', distance: 6 },
    { date: '2024-07-19', distance: 7 }, { date: '2024-07-21', distance: 10 },
    { date: '2024-07-22', distance: 5 }, { date: '2024-07-24', distance: 8 },
    { date: '2024-07-25', distance: 5 },
  ]
};
