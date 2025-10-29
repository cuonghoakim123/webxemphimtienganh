// Zustand Store for Authentication
import { create } from 'zustand';
import { User } from '@/types';
import { 
  loginUser, 
  registerUser, 
  logoutUser, 
  loginWithGoogle,
  getCurrentUserData,
  updateUserProfile as updateProfile
} from '@/services/auth.service';
import { auth } from '@/services/firebase';
import { onAuthStateChanged } from 'firebase/auth';

interface AuthState {
  currentUser: User | null;
  loading: boolean;
  error: string | null;
  
  // Actions
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, displayName: string) => Promise<void>;
  logout: () => Promise<void>;
  googleLogin: () => Promise<void>;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  updateUserProfile: (data: Partial<User>) => Promise<void>;
  initAuth: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  currentUser: null,
  loading: true,
  error: null,

  login: async (email: string, password: string) => {
    try {
      set({ loading: true, error: null });
      const user = await loginUser(email, password);
      set({ currentUser: user, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  register: async (email: string, password: string, displayName: string) => {
    try {
      set({ loading: true, error: null });
      const user = await registerUser(email, password, displayName);
      set({ currentUser: user, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  logout: async () => {
    try {
      set({ loading: true });
      await logoutUser();
      set({ currentUser: null, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  googleLogin: async () => {
    try {
      set({ loading: true, error: null });
      const user = await loginWithGoogle();
      set({ currentUser: user, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  setUser: (user: User | null) => {
    set({ currentUser: user });
  },

  setLoading: (loading: boolean) => {
    set({ loading });
  },

  setError: (error: string | null) => {
    set({ error });
  },

  updateUserProfile: async (data: Partial<User>) => {
    try {
      const { currentUser } = get();
      if (!currentUser) throw new Error('No user logged in');
      
      await updateProfile(currentUser.uid, data);
      set({ currentUser: { ...currentUser, ...data } });
    } catch (error: any) {
      set({ error: error.message });
      throw error;
    }
  },

  // Initialize auth state listener
  initAuth: () => {
    if (!auth) {
      set({ loading: false });
      return;
    }
    onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userData = await getCurrentUserData(firebaseUser.uid);
        set({ currentUser: userData, loading: false });
      } else {
        set({ currentUser: null, loading: false });
      }
    });
  },
}));
