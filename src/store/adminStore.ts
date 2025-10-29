import { create } from 'zustand';
import { User, Movie } from '@/types';
import { getAllUsers, updateUserRole } from '@/services/auth.service';
import { getMovies, addMovie, updateMovie, deleteMovie } from '@/services/movie.service';

interface AdminState {
  users: User[];
  movies: Movie[];
  loading: boolean;
  error: string | null;
  fetchUsers: () => Promise<void>;
  fetchMovies: () => Promise<void>;
  updateUserRole: (uid: string, role: 'user' | 'admin') => Promise<void>;
  addMovie: (movieData: Omit<Movie, 'id'>) => Promise<void>;
  updateMovie: (id: string, movieData: Partial<Movie>) => Promise<void>;
  deleteMovie: (id: string) => Promise<void>;
}

export const useAdminStore = create<AdminState>((set) => ({
  users: [],
  movies: [],
  loading: false,
  error: null,
  fetchUsers: async () => {
    try {
      set({ loading: true, error: null });
      const users = await getAllUsers();
      set({ users, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },
  fetchMovies: async () => {
    try {
      set({ loading: true, error: null });
      const movies = await getMovies();
      set({ movies, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },
  updateUserRole: async (uid: string, role: 'user' | 'admin') => {
    try {
      await updateUserRole(uid, role);
      set((state) => ({
        users: state.users.map((user) =>
          user.uid === uid ? { ...user, role } : user
        ),
      }));
    } catch (error: any) {
      set({ error: error.message });
      throw error;
    }
  },
  addMovie: async (movieData: Omit<Movie, 'id'>) => {
    try {
      const newMovieId = await addMovie(movieData);
      set((state) => ({
        movies: [...state.movies, { ...movieData, id: newMovieId }],
      }));
    } catch (error: any) {
      set({ error: error.message });
      throw error;
    }
  },
  updateMovie: async (id: string, movieData: Partial<Movie>) => {
    try {
      await updateMovie(id, movieData);
      set((state) => ({
        movies: state.movies.map((movie) =>
          movie.id === id ? { ...movie, ...movieData } : movie
        ),
      }));
    } catch (error: any) {
      set({ error: error.message });
      throw error;
    }
  },
  deleteMovie: async (id: string) => {
    try {
      await deleteMovie(id);
      set((state) => ({
        movies: state.movies.filter((movie) => movie.id !== id),
      }));
    } catch (error: any) {
      set({ error: error.message });
      throw error;
    }
  },
}));

