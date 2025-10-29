// Vocabulary Service
import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { Vocabulary } from '@/types';

// Get user's vocabulary
export const getUserVocabulary = async (userId: string): Promise<Vocabulary[]> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    const q = query(
      collection(db, 'vocabulary'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Vocabulary));
  } catch (error) {
    console.error('Error getting vocabulary:', error);
    throw error;
  }
};

// Add vocabulary
export const addVocabulary = async (
  vocabData: Omit<Vocabulary, 'id' | 'createdAt' | 'reviewCount' | 'learned'>
): Promise<string> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    const docRef = await addDoc(collection(db, 'vocabulary'), {
      ...vocabData,
      learned: false,
      reviewCount: 0,
      nextReview: Timestamp.now(),
      createdAt: Timestamp.now(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding vocabulary:', error);
    throw error;
  }
};

// Update vocabulary
export const updateVocabulary = async (
  id: string,
  data: Partial<Vocabulary>
): Promise<void> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    await updateDoc(doc(db, 'vocabulary', id), data);
  } catch (error) {
    console.error('Error updating vocabulary:', error);
    throw error;
  }
};

// Delete vocabulary
export const deleteVocabulary = async (id: string): Promise<void> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    await deleteDoc(doc(db, 'vocabulary', id));
  } catch (error) {
    console.error('Error deleting vocabulary:', error);
    throw error;
  }
};

// Mark vocabulary as learned
export const markAsLearned = async (id: string, learned: boolean): Promise<void> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    await updateDoc(doc(db, 'vocabulary', id), {
      learned,
      reviewCount: learned ? 1 : 0,
      nextReview: learned 
        ? Timestamp.fromDate(new Date(Date.now() + 24 * 60 * 60 * 1000)) // +1 day
        : Timestamp.now(),
    });
  } catch (error) {
    console.error('Error marking vocabulary:', error);
    throw error;
  }
};

// Get vocabulary due for review
export const getVocabularyForReview = async (userId: string): Promise<Vocabulary[]> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    const now = Timestamp.now();
    const q = query(
      collection(db, 'vocabulary'),
      where('userId', '==', userId),
      where('nextReview', '<=', now),
      orderBy('nextReview', 'asc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Vocabulary));
  } catch (error) {
    console.error('Error getting review vocabulary:', error);
    throw error;
  }
};
