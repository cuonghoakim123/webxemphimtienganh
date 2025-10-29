// Watch History & Watchlist Service
import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp,
  setDoc,
} from 'firebase/firestore';
import { db } from './firebase';
import { WatchHistory, Watchlist, Movie } from '@/types';

// ============= WATCH HISTORY =============

// Get user's watch history
export const getUserWatchHistory = async (userId: string): Promise<WatchHistory[]> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    const q = query(
      collection(db, 'watchHistory'),
      where('userId', '==', userId),
      orderBy('lastWatched', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as WatchHistory));
  } catch (error) {
    console.error('Error getting watch history:', error);
    throw error;
  }
};

// Get watch history for specific movie
export const getMovieWatchHistory = async (
  userId: string,
  movieId: string
): Promise<WatchHistory | null> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    const q = query(
      collection(db, 'watchHistory'),
      where('userId', '==', userId),
      where('movieId', '==', movieId)
    );
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      const doc = snapshot.docs[0];
      return { id: doc.id, ...doc.data() } as WatchHistory;
    }
    return null;
  } catch (error) {
    console.error('Error getting movie watch history:', error);
    throw error;
  }
};

// Save watch progress
export const saveWatchProgress = async (
  userId: string,
  movieId: string,
  progress: number,
  duration: number
): Promise<void> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    const existing = await getMovieWatchHistory(userId, movieId);
    const completed = progress >= duration * 0.9; // 90% considered complete

    if (existing) {
      await updateDoc(doc(db, 'watchHistory', existing.id), {
        progress,
        completed,
        lastWatched: Timestamp.now(),
      });
    } else {
      await addDoc(collection(db, 'watchHistory'), {
        userId,
        movieId,
        progress,
        completed,
        lastWatched: Timestamp.now(),
      });
    }
  } catch (error) {
    console.error('Error saving watch progress:', error);
    throw error;
  }
};

// Clear watch history
export const clearWatchHistory = async (userId: string): Promise<void> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    const q = query(collection(db, 'watchHistory'), where('userId', '==', userId));
    const snapshot = await getDocs(q);
    const deletePromises = snapshot.docs.map((doc) => deleteDoc(doc.ref));
    await Promise.all(deletePromises);
  } catch (error) {
    console.error('Error clearing watch history:', error);
    throw error;
  }
};

// ============= WATCHLIST =============

// Get user's watchlist
export const getUserWatchlist = async (userId: string): Promise<Watchlist[]> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    const q = query(
      collection(db, 'watchlist'),
      where('userId', '==', userId),
      orderBy('addedAt', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Watchlist));
  } catch (error) {
    console.error('Error getting watchlist:', error);
    throw error;
  }
};

// Check if movie is in watchlist
export const isInWatchlist = async (
  userId: string,
  movieId: string
): Promise<boolean> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    const q = query(
      collection(db, 'watchlist'),
      where('userId', '==', userId),
      where('movieId', '==', movieId)
    );
    const snapshot = await getDocs(q);
    return !snapshot.empty;
  } catch (error) {
    console.error('Error checking watchlist:', error);
    return false;
  }
};

// Add to watchlist
export const addToWatchlist = async (
  userId: string,
  movieId: string
): Promise<void> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    const exists = await isInWatchlist(userId, movieId);
    if (!exists) {
      await addDoc(collection(db, 'watchlist'), {
        userId,
        movieId,
        addedAt: Timestamp.now(),
      });
    }
  } catch (error) {
    console.error('Error adding to watchlist:', error);
    throw error;
  }
};

// Remove from watchlist
export const removeFromWatchlist = async (
  userId: string,
  movieId: string
): Promise<void> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    const q = query(
      collection(db, 'watchlist'),
      where('userId', '==', userId),
      where('movieId', '==', movieId)
    );
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      await deleteDoc(snapshot.docs[0].ref);
    }
  } catch (error) {
    console.error('Error removing from watchlist:', error);
    throw error;
  }
};

// Toggle watchlist
export const toggleWatchlist = async (
  userId: string,
  movieId: string
): Promise<boolean> => {
  try {
    const inWatchlist = await isInWatchlist(userId, movieId);
    if (inWatchlist) {
      await removeFromWatchlist(userId, movieId);
      return false;
    } else {
      await addToWatchlist(userId, movieId);
      return true;
    }
  } catch (error) {
    console.error('Error toggling watchlist:', error);
    throw error;
  }
};
