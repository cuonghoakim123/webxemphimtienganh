// Zustand Store for Vocabulary
import { create } from 'zustand';
import { Vocabulary } from '@/types';
import {
  getUserVocabulary,
  addVocabulary as addVocab,
  updateVocabulary,
  deleteVocabulary,
  markAsLearned,
  getVocabularyForReview,
} from '@/services/vocabulary.service';

interface VocabularyState {
  vocabulary: Vocabulary[];
  reviewWords: Vocabulary[];
  loading: boolean;
  error: string | null;

  // Actions
  fetchVocabulary: (userId: string) => Promise<void>;
  fetchReviewWords: (userId: string) => Promise<void>;
  addWord: (data: Omit<Vocabulary, 'id' | 'createdAt' | 'reviewCount' | 'learned'>) => Promise<void>;
  updateWord: (id: string, data: Partial<Vocabulary>) => Promise<void>;
  deleteWord: (id: string) => Promise<void>;
  markWordLearned: (id: string, learned: boolean) => Promise<void>;
  clearError: () => void;
}

export const useVocabularyStore = create<VocabularyState>((set, get) => ({
  vocabulary: [],
  reviewWords: [],
  loading: false,
  error: null,

  fetchVocabulary: async (userId: string) => {
    try {
      set({ loading: true, error: null });
      const vocabulary = await getUserVocabulary(userId);
      set({ vocabulary, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  fetchReviewWords: async (userId: string) => {
    try {
      const words = await getVocabularyForReview(userId);
      set({ reviewWords: words });
    } catch (error: any) {
      console.error('Error fetching review words:', error);
    }
  },

  addWord: async (data) => {
    try {
      set({ loading: true, error: null });
      await addVocab(data);
      
      // Refresh vocabulary list
      const { vocabulary } = get();
      set({ loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  updateWord: async (id: string, data: Partial<Vocabulary>) => {
    try {
      await updateVocabulary(id, data);
      
      // Update local state
      const { vocabulary } = get();
      const updated = vocabulary.map(word => 
        word.id === id ? { ...word, ...data } : word
      );
      set({ vocabulary: updated });
    } catch (error: any) {
      set({ error: error.message });
      throw error;
    }
  },

  deleteWord: async (id: string) => {
    try {
      await deleteVocabulary(id);
      
      // Remove from local state
      const { vocabulary } = get();
      set({ vocabulary: vocabulary.filter(word => word.id !== id) });
    } catch (error: any) {
      set({ error: error.message });
      throw error;
    }
  },

  markWordLearned: async (id: string, learned: boolean) => {
    try {
      await markAsLearned(id, learned);
      
      // Update local state
      const { vocabulary } = get();
      const updated = vocabulary.map(word =>
        word.id === id ? { ...word, learned } : word
      );
      set({ vocabulary: updated });
    } catch (error: any) {
      set({ error: error.message });
      throw error;
    }
  },

  clearError: () => {
    set({ error: null });
  },
}));
