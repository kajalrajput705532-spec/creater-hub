// Auth/global client state. Zustand chosen for being tiny, hook-based, and
// boilerplate-free — easy to explain vs Redux, and it lives outside the UI tree.
import {create} from 'zustand';
import {AppUser} from '../types';
import {authService} from '../services/authService';
import {authErrorMessage} from '../utils/format';

interface AuthState {
  user: AppUser | null;
  initializing: boolean; // true until the first onAuthStateChanged resolves
  submitting: boolean; // true during login/signup network calls
  error: string | null;

  init: () => () => void; // sets up the listener, returns unsubscribe
  signIn: (email: string, password: string) => Promise<boolean>;
  signUp: (name: string, email: string, password: string) => Promise<boolean>;
  signOut: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  initializing: true,
  submitting: false,
  error: null,

  init: () => {
    return authService.onAuthStateChanged(user => {
      set({user, initializing: false});
    });
  },

  signIn: async (email, password) => {
    set({submitting: true, error: null});
    try {
      const user = await authService.signIn(email, password);
      set({user, submitting: false});
      return true;
    } catch (e: any) {
      set({submitting: false, error: authErrorMessage(e?.code ?? '')});
      return false;
    }
  },

  signUp: async (name, email, password) => {
    set({submitting: true, error: null});
    try {
      const user = await authService.signUp(name, email, password);
      set({user, submitting: false});
      return true;
    } catch (e: any) {
      set({submitting: false, error: authErrorMessage(e?.code ?? '')});
      return false;
    }
  },

  signOut: async () => {
    await authService.signOut();
    set({user: null});
  },

  clearError: () => set({error: null}),
}));
