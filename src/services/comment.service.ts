// Comment Service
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
  Timestamp,
  increment,
  arrayUnion,
  arrayRemove,
} from 'firebase/firestore';
import { db } from './firebase';
import { Comment } from '@/types';

// Get comments for a movie
export const getMovieComments = async (movieId: string): Promise<Comment[]> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    const q = query(
      collection(db, 'comments'),
      where('movieId', '==', movieId),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Comment));
  } catch (error) {
    console.error('Error getting comments:', error);
    throw error;
  }
};

// Add comment
export const addComment = async (
  commentData: Omit<Comment, 'id' | 'createdAt' | 'likes' | 'likedBy'>
): Promise<string> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    const docRef = await addDoc(collection(db, 'comments'), {
      ...commentData,
      createdAt: Timestamp.now(),
      likes: 0,
      likedBy: [],
    });

    // Update movie rating if rating provided
    if (commentData.rating) {
      await updateMovieRating(commentData.movieId, commentData.rating);
    }

    return docRef.id;
  } catch (error) {
    console.error('Error adding comment:', error);
    throw error;
  }
};

// Update comment
export const updateComment = async (
  id: string,
  content: string
): Promise<void> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    await updateDoc(doc(db, 'comments', id), { content });
  } catch (error) {
    console.error('Error updating comment:', error);
    throw error;
  }
};

// Delete comment
export const deleteComment = async (id: string): Promise<void> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    await deleteDoc(doc(db, 'comments', id));
  } catch (error) {
    console.error('Error deleting comment:', error);
    throw error;
  }
};

// Like/Unlike comment
export const toggleLikeComment = async (
  commentId: string,
  userId: string,
  isLiked: boolean
): Promise<void> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    const commentRef = doc(db, 'comments', commentId);
    
    if (isLiked) {
      // Unlike
      await updateDoc(commentRef, {
        likes: increment(-1),
        likedBy: arrayRemove(userId),
      });
    } else {
      // Like
      await updateDoc(commentRef, {
        likes: increment(1),
        likedBy: arrayUnion(userId),
      });
    }
  } catch (error) {
    console.error('Error toggling like:', error);
    throw error;
  }
};

// Add reply to comment
export const addReply = async (
  parentCommentId: string,
  replyData: Omit<Comment, 'id' | 'createdAt' | 'likes' | 'likedBy'>
): Promise<void> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    const reply = {
      ...replyData,
      createdAt: Timestamp.now(),
      likes: 0,
      likedBy: [],
    };

    await updateDoc(doc(db, 'comments', parentCommentId), {
      replies: arrayUnion(reply),
    });
  } catch (error) {
    console.error('Error adding reply:', error);
    throw error;
  }
};

// Helper: Update movie rating
const updateMovieRating = async (movieId: string, newRating: number): Promise<void> => {
  if (!db) {
    console.error('Firebase is not initialized.');
    return;
  }
  try {
    const movieRef = doc(db, 'movies', movieId);

    // Get current rating data
    const movieDoc = await getDoc(movieRef);
    const currentData = movieDoc.data();
    
    if (currentData) {
      const currentRating = currentData.rating || 0;
      const currentCount = currentData.ratingCount || 0;
      
      // Calculate new average
      const newCount = currentCount + 1;
      const newAverage = (currentRating * currentCount + newRating) / newCount;
      
      await updateDoc(movieRef, {
        rating: newAverage,
        ratingCount: newCount,
      });
    }
  } catch (error) {
    console.error('Error updating movie rating:', error);
  }
};
