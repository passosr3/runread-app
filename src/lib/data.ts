import type { Book, UserProgress, Challenge, Badge, User } from './types';
import { Rocket, Sparkles, Sword, Brain, Award, Star } from 'lucide-react';

export const books: Book[] = [
  {
    id: '1',
    title: 'Duna',
    author: 'Frank Herbert',
    coverImageId: 'book-dune',
    synopsis: 'Ambientado no planeta deserto de Arrakis, Duna é a história do garoto Paul Atreides, herdeiro de uma família nobre encarregada de governar um mundo inóspito onde a única coisa de valor é a "especiaria" melange, uma droga capaz de prolongar a vida e expandir a consciência.',
    genre: 'Ficção Científica',
    durationMinutes: 1260,
    rating: 4.9,
  },
  {
    id: '2',
    title: 'Hábitos Atômicos',
    author: 'James Clear',
    coverImageId: 'book-atomic-habits',
    synopsis: 'Uma maneira fácil e comprovada de construir bons hábitos e quebrar os maus. James Clear, um especialista em formação de hábitos, revela estratégias práticas que o ensinarão exatamente como formar bons hábitos, quebrar os maus e dominar os pequenos comportamentos que levam a resultados notáveis.',
    genre: 'Autoajuda',
    durationMinutes: 340,
    rating: 4.8,
  },
  {
    id: '3',
    title: 'Projeto Hail Mary',
    author: 'Andy Weir',
    coverImageId: 'book-project-hail-mary',
    synopsis: "Ryland Grace é o único sobrevivente em uma missão desesperada de última chance - e se ele falhar, a humanidade e a própria Terra perecerão. Exceto que, no momento, ele não sabe disso. Ele não consegue nem se lembrar do próprio nome, muito menos da natureza de sua missão ou como completá-la.",
    genre: 'Ficção Científica',
    durationMinutes: 960,
    rating: 4.9,
  },
  {
    id: '4',
    title: 'Sapiens: Uma Breve História da Humanidade',
    author: 'Yuval Noah Harari',
    coverImageId: 'book-sapiens',
    synopsis: 'Uma narrativa inovadora da criação e evolução da humanidade que explora as maneiras pelas quais a biologia e a história nos definiram e aprimoraram nossa compreensão do que significa ser "humano".',
    genre: 'Não-ficção',
    durationMinutes: 915,
    rating: 4.7,
  },
  {
    id: '5',
    title: 'O Hobbit',
    author: 'J.R.R. Tolkien',
    coverImageId: 'book-the-hobbit',
    synopsis: "Um grande clássico moderno e o prelúdio de O Senhor dos Anéis. Bilbo Bolseiro é um hobbit que desfruta de uma vida confortável e sem ambições, raramente viajando para além de sua despensa ou adega. Mas seu contentamento é perturbado quando o mago Gandalf e uma companhia de anões chegam à sua porta.",
    genre: 'Fantasia',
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
    { id: 'sci-fi-master', name: 'Mestre Sci-Fi', icon: Rocket },
    { id: 'growth-guru', name: 'Guru do Crescimento', icon: Sparkles },
    { id: 'fantasy-explorer', name: 'Explorador de Fantasia', icon: Sword },
    { id: 'first-run', name: 'Primeira Corrida', icon: Award },
    { id: 'first-book', name: 'Primeiro Livro', icon: Brain },
    { id: '100km-club', name: 'Clube dos 100km', icon: Star },
];

export const challenges: Challenge[] = [
  {
    id: '1',
    title: 'Corredor Cósmico',
    description: 'Viaje pelas estrelas completando estas épicas aventuras de ficção científica.',
    imageId: 'challenge-sci-fi',
    requiredBooks: ['1', '3'],
    badgeId: 'sci-fi-master',
  },
  {
    id: '2',
    title: 'O Caminho do Crescimento',
    description: 'Aprimore sua mente e corpo com estes livros essenciais de autodesenvolvimento.',
    imageId: 'challenge-self-growth',
    requiredBooks: ['2', '4'],
    badgeId: 'growth-guru',
  },
  {
    id: '3',
    title: 'Jornada Fantástica',
    description: 'Explore mundos mágicos e contos épicos em suas corridas.',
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
