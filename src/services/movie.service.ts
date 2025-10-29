// Movie Service
import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  increment,
  Timestamp,
  QueryConstraint,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { db, storage } from './firebase';
import { Movie, Subtitle, SearchParams } from '@/types';

// Get all movies with pagination and filters
export const getMovies = async (params: SearchParams = {}): Promise<Movie[]> => {
  if (!db) {
    console.warn('Firebase is not initialized. Movie service will be disabled.');
    return [];
  }
  try {
    const { filters, page = 1, limit: pageLimit = 20 } = params;
    const constraints: QueryConstraint[] = [];

    // Apply filters
    if (filters?.genre && filters.genre.length > 0) {
      constraints.push(where('genre', 'array-contains-any', filters.genre));
    }

    if (filters?.difficulty && filters.difficulty.length > 0) {
      constraints.push(where('difficulty', 'in', filters.difficulty));
    }

    if (filters?.rating) {
      constraints.push(where('rating', '>=', filters.rating));
    }

    // Apply sorting
    switch (filters?.sortBy) {
      case 'latest':
        constraints.push(orderBy('createdAt', 'desc'));
        break;
      case 'popular':
        constraints.push(orderBy('views', 'desc'));
        break;
      case 'rating':
        constraints.push(orderBy('rating', 'desc'));
        break;
      default:
        constraints.push(orderBy('createdAt', 'desc'));
    }

    constraints.push(limit(pageLimit));

    const q = query(collection(db, 'movies'), ...constraints);
    const snapshot = await getDocs(q);

    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Movie));
  } catch (error) {
    console.error('Error getting movies:', error);
    throw error;
  }
};

// Get movie by ID
export const getMovieById = async (id: string): Promise<Movie | null> => {
  if (!db) {
    console.warn('Firebase is not initialized. Movie service will be disabled.');
    return null;
  }
  try {
    const movieDoc = await getDoc(doc(db, 'movies', id));
    if (movieDoc.exists()) {
      return { id: movieDoc.id, ...movieDoc.data() } as Movie;
    }
    return null;
  } catch (error) {
    console.error('Error getting movie:', error);
    throw error;
  }
};

// Search movies by title
export const searchMovies = async (searchQuery: string): Promise<Movie[]> => {
  if (!db) {
    console.warn('Firebase is not initialized. Movie service will be disabled.');
    return [];
  }
  try {
    // Note: Firestore doesn't support full-text search natively
    // For production, consider using Algolia or Elasticsearch
    const q = query(
      collection(db, 'movies'),
      orderBy('title'),
      limit(20)
    );

    const snapshot = await getDocs(q);
    const movies = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Movie));

    // Client-side filtering (temporary solution)
    return movies.filter(
      (movie) =>
        movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        movie.titleVi.toLowerCase().includes(searchQuery.toLowerCase())
    );
  } catch (error) {
    console.error('Error searching movies:', error);
    throw error;
  }
};

// Add new movie
export const addMovie = async (movieData: Omit<Movie, 'id'>): Promise<string> => {
  if (!db) {
    console.warn('Firebase is not initialized. Movie service will be disabled.');
    return '';
  }
  try {
    const docRef = await addDoc(collection(db, 'movies'), {
      ...movieData,
      createdAt: Timestamp.now(),
      views: 0,
      rating: 0,
      ratingCount: 0,
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding movie:', error);
    throw error;
  }
};

// Update movie
export const updateMovie = async (
  id: string,
  data: Partial<Movie>
): Promise<void> => {
  if (!db) {
    console.warn('Firebase is not initialized. Movie service will be disabled.');
    return;
  }
  try {
    await updateDoc(doc(db, 'movies', id), data);
  } catch (error) {
    console.error('Error updating movie:', error);
    throw error;
  }
};

// Delete movie
export const deleteMovie = async (id: string): Promise<void> => {
  if (!db) {
    console.warn('Firebase is not initialized. Movie service will be disabled.');
    return;
  }
  try {
    await deleteDoc(doc(db, 'movies', id));
  } catch (error) {
    console.error('Error deleting movie:', error);
    throw error;
  }
};

// Increment movie views
export const incrementMovieViews = async (id: string): Promise<void> => {
  if (!db) {
    console.warn('Firebase is not initialized. Movie service will be disabled.');
    return;
  }
  try {
    await updateDoc(doc(db, 'movies', id), {
      views: increment(1),
    });
  } catch (error) {
    console.error('Error incrementing views:', error);
    throw error;
  }
};

// Upload video file
export const uploadVideo = async (
  file: File,
  movieId: string,
  onProgress?: (progress: number) => void
): Promise<string> => {
  if (!storage) {
    console.warn('Firebase is not initialized. Movie service will be disabled.');
    return '';
  }
  try {
    const storageRef = ref(storage, `videos/${movieId}/${file.name}`);
    await uploadBytes(storageRef, file);
    const url = await getDownloadURL(storageRef);
    return url;
  } catch (error) {
    console.error('Error uploading video:', error);
    throw error;
  }
};

// Upload subtitle file
export const uploadSubtitle = async (
  file: File,
  movieId: string,
  language: 'en' | 'vi'
): Promise<Subtitle> => {
  if (!storage || !db) {
    const message = 'Firebase is not initialized. Subtitle service will be disabled.';
    console.warn(message);
    throw new Error(message);
  }
  try {
    const storageRef = ref(storage, `subtitles/${movieId}/${language}_${file.name}`);
    await uploadBytes(storageRef, file);
    const fileUrl = await getDownloadURL(storageRef);

    const subtitleData = {
      movieId,
      language,
      fileUrl,
      format: file.name.endsWith('.vtt') ? 'vtt' : 'srt',
      createdAt: Timestamp.now(),
    } as Omit<Subtitle, 'id'>;

    const docRef = await addDoc(collection(db, 'subtitles'), subtitleData);

    return { id: docRef.id, ...subtitleData } as Subtitle;
  } catch (error) {
    console.error('Error uploading subtitle:', error);
    throw error;
  }
};

// Get subtitles for movie
export const getMovieSubtitles = async (movieId: string): Promise<Subtitle[]> => {
  if (!db) {
    console.warn('Firebase is not initialized. Movie service will be disabled.');
    return [];
  }
  try {
    const q = query(collection(db, 'subtitles'), where('movieId', '==', movieId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Subtitle));
  } catch (error) {
    console.error('Error getting subtitles:', error);
    throw error;
  }
};

// Get featured movies
export const getFeaturedMovies = async (limitCount = 10): Promise<Movie[]> => {
  if (!db) {
    console.warn('Firebase is not initialized. Movie service will be disabled.');
    return [];
  }
  try {
    const q = query(
      collection(db, 'movies'),
      orderBy('rating', 'desc'),
      limit(limitCount)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Movie));
  } catch (error) {
    console.error('Error getting featured movies:', error);
    throw error;
  }
};

// Get trending movies
export const getTrendingMovies = async (limitCount = 10): Promise<Movie[]> => {
  if (!db) {
    console.warn('Firebase is not initialized. Movie service will be disabled.');
    return [];
  }
  try {
    const q = query(
      collection(db, 'movies'),
      orderBy('views', 'desc'),
      limit(limitCount)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Movie));
  } catch (error) {
    console.error('Error getting trending movies:', error);
    throw error;
  }
};
