// TypeScript Types and Interfaces

import { Timestamp } from 'firebase/firestore';

// User Types
export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  favoriteGenres: string[];
  createdAt: Timestamp;
  lastActive: Timestamp;
  role?: 'user' | 'admin';
}

// Movie Types
export interface Movie {
  id: string;
  title: string;
  titleVi: string;
  description: string;
  descriptionVi: string;
  genre: string[];
  releaseYear: number;
  duration: number; // seconds
  rating: number;
  ratingCount: number;
  difficulty: 'easy' | 'medium' | 'hard';
  videoUrl: string;
  thumbnailUrl: string;
  trailerUrl?: string;
  director: string;
  cast: string[];
  createdAt: Timestamp;
  views: number;
}

// Subtitle Types
export interface Subtitle {
  id: string;
  movieId: string;
  language: 'en' | 'vi';
  fileUrl: string;
  format: 'vtt' | 'srt';
  createdAt: Timestamp;
}

export interface SubtitleCue {
  start: number;
  end: number;
  text: string;
}

// Comment Types
export interface Comment {
  id: string;
  movieId: string;
  userId: string;
  userName: string;
  userPhoto?: string;
  content: string;
  rating?: number;
  createdAt: Timestamp;
  likes: number;
  likedBy?: string[];
  replies?: Comment[];
}

// Vocabulary Types
export interface Vocabulary {
  id: string;
  userId: string;
  word: string;
  definition: string;
  example: string;
  movieId: string;
  movieTitle: string;
  timestamp: number;
  phonetic?: string;
  audioUrl?: string;
  learned: boolean;
  reviewCount: number;
  nextReview: Timestamp;
  createdAt: Timestamp;
}

// Watch History Types
export interface WatchHistory {
  id: string;
  userId: string;
  movieId: string;
  progress: number; // seconds
  completed: boolean;
  lastWatched: Timestamp;
}

// Watchlist Types
export interface Watchlist {
  id: string;
  userId: string;
  movieId: string;
  addedAt: Timestamp;
}

// Dictionary API Response
export interface DictionaryResponse {
  word: string;
  phonetic?: string;
  phonetics: Array<{
    text: string;
    audio?: string;
  }>;
  meanings: Array<{
    partOfSpeech: string;
    definitions: Array<{
      definition: string;
      example?: string;
      synonyms?: string[];
      antonyms?: string[];
    }>;
  }>;
}

// Auth Context Types
export interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, displayName: string) => Promise<void>;
  logout: () => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  updateUserProfile: (data: Partial<User>) => Promise<void>;
}

// Player State
export interface PlayerState {
  playing: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  playbackRate: number;
  subtitleLanguage: 'en' | 'vi' | 'both';
  showSubtitle: boolean;
  repeatMode: boolean;
  repeatStart?: number;
  repeatEnd?: number;
}

// Filter & Search Types
export interface MovieFilters {
  genre?: string[];
  difficulty?: ('easy' | 'medium' | 'hard')[];
  releaseYear?: number[];
  rating?: number;
  sortBy?: 'latest' | 'popular' | 'rating' | 'views';
}

export interface SearchParams {
  query?: string;
  filters?: MovieFilters;
  page?: number;
  limit?: number;
}
