// Zustand Store for Movies
import { create } from 'zustand';
import { Movie, SearchParams } from '@/types';
import {
  getMovies,
  getMovieById,
  searchMovies,
  getFeaturedMovies,
  getTrendingMovies,
} from '@/services/movie.service';

interface MovieState {
  movies: Movie[];
  featuredMovies: Movie[];
  trendingMovies: Movie[];
  currentMovie: Movie | null;
  loading: boolean;
  error: string | null;
  searchQuery: string;

  // Actions
  fetchMovies: (params?: SearchParams) => Promise<void>;
  fetchFeaturedMovies: () => Promise<void>;
  fetchTrendingMovies: () => Promise<void>;
  fetchMovieById: (id: string) => Promise<void>;
  searchMoviesByQuery: (query: string) => Promise<void>;
  setCurrentMovie: (movie: Movie | null) => void;
  setSearchQuery: (query: string) => void;
  clearError: () => void;
}

export const useMovieStore = create<MovieState>((set) => ({
  movies: [],
  featuredMovies: [],
  trendingMovies: [],
  currentMovie: null,
  loading: false,
  error: null,
  searchQuery: '',

  fetchMovies: async (params?: SearchParams) => {
    try {
      set({ loading: true, error: null });
      const movies = await getMovies(params);
      set({ movies, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  fetchFeaturedMovies: async () => {
    try {
      const movies = await getFeaturedMovies();
      set({ featuredMovies: movies });
    } catch (error: any) {
      console.error('Error fetching featured movies:', error);
    }
  },

  fetchTrendingMovies: async () => {
    try {
      const movies = await getTrendingMovies();
      set({ trendingMovies: movies });
    } catch (error: any) {
      console.error('Error fetching trending movies:', error);
    }
  },

  fetchMovieById: async (id: string) => {
    try {
      set({ loading: true, error: null });
      const movie = await getMovieById(id);
      set({ currentMovie: movie, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  searchMoviesByQuery: async (query: string) => {
    try {
      set({ loading: true, error: null, searchQuery: query });
      const movies = await searchMovies(query);
      set({ movies, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  setCurrentMovie: (movie: Movie | null) => {
    set({ currentMovie: movie });
  },

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },

  clearError: () => {
    set({ error: null });
  },
}));
