import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Movie, Franchise, UserMovieState } from '../types';

const STORAGE_KEY_MOVIES = '@saga_tracker_movies';
const STORAGE_KEY_FRANCHISES = '@saga_tracker_franchises';
const STORAGE_KEY_USER_STATES = '@saga_tracker_user_states';

interface StoreState {
  movies: Movie[];
  franchises: Franchise[];
  userMovieStates: Record<string, UserMovieState>;
  isLoaded: boolean;

  // Actions
  loadFromStorage: () => Promise<void>;
  addMovies: (movies: Movie[]) => Promise<void>;
  addFranchise: (franchise: Franchise) => Promise<void>;
  setMoviePoster: (movieId: string, posterUrl: string) => Promise<void>;
  toggleWatched: (movieId: string) => Promise<void>;
  setRating: (movieId: string, rating: number) => Promise<void>;
  setNotes: (movieId: string, notes: string) => Promise<void>;
  replaceMovies: (movies: Movie[]) => Promise<void>;
}

export const useStore = create<StoreState>((set, get) => ({
  movies: [],
  franchises: [],
  userMovieStates: {},
  isLoaded: false,

  loadFromStorage: async () => {
    try {
      const [moviesRaw, franchisesRaw, statesRaw] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEY_MOVIES),
        AsyncStorage.getItem(STORAGE_KEY_FRANCHISES),
        AsyncStorage.getItem(STORAGE_KEY_USER_STATES),
      ]);

      const movies: Movie[] = moviesRaw ? JSON.parse(moviesRaw) : [];
      const franchises: Franchise[] = franchisesRaw ? JSON.parse(franchisesRaw) : [];
      const userMovieStates: Record<string, UserMovieState> = statesRaw
        ? JSON.parse(statesRaw)
        : {};

      set({ movies, franchises, userMovieStates, isLoaded: true });
    } catch (e) {
      console.error('Failed to load from storage', e);
      set({ isLoaded: true });
    }
  },

  addMovies: async (newMovies: Movie[]) => {
    const { movies, franchises } = get();
    const existingIds = new Set(movies.map((m) => m.id));
    const toAdd = newMovies.filter((m) => !existingIds.has(m.id));
    const updatedMovies = [...movies, ...toAdd];

    // Auto-create franchise if needed
    const existingFranchiseIds = new Set(franchises.map((f) => f.id));
    const newFranchises: Franchise[] = [];
    for (const movie of toAdd) {
      const fId = movie.franchise.toLowerCase().replace(/\s+/g, '-');
      if (!existingFranchiseIds.has(fId)) {
        existingFranchiseIds.add(fId);
        newFranchises.push({ id: fId, name: movie.franchise });
      }
    }
    const updatedFranchises = [...franchises, ...newFranchises];

    set({ movies: updatedMovies, franchises: updatedFranchises });
    await Promise.all([
      AsyncStorage.setItem(STORAGE_KEY_MOVIES, JSON.stringify(updatedMovies)),
      AsyncStorage.setItem(STORAGE_KEY_FRANCHISES, JSON.stringify(updatedFranchises)),
    ]);
  },

  addFranchise: async (franchise: Franchise) => {
    const { franchises } = get();
    if (franchises.find((f) => f.id === franchise.id)) return;
    const updated = [...franchises, franchise];
    set({ franchises: updated });
    await AsyncStorage.setItem(STORAGE_KEY_FRANCHISES, JSON.stringify(updated));
  },

  setMoviePoster: async (movieId: string, posterUrl: string) => {
    const { movies } = get();
    const updated = movies.map((m) => (m.id === movieId ? { ...m, posterUrl } : m));
    set({ movies: updated });
    await AsyncStorage.setItem(STORAGE_KEY_MOVIES, JSON.stringify(updated));
  },

  toggleWatched: async (movieId: string) => {
    const { userMovieStates } = get();
    const current = userMovieStates[movieId] || { movieId, watched: false };
    const updated = {
      ...userMovieStates,
      [movieId]: {
        ...current,
        watched: !current.watched,
        watchedDate: !current.watched ? new Date().toISOString() : undefined,
      },
    };
    set({ userMovieStates: updated });
    await AsyncStorage.setItem(STORAGE_KEY_USER_STATES, JSON.stringify(updated));
  },

  setRating: async (movieId: string, rating: number) => {
    const { userMovieStates } = get();
    const current = userMovieStates[movieId] || { movieId, watched: false };
    const updated = {
      ...userMovieStates,
      [movieId]: { ...current, rating },
    };
    set({ userMovieStates: updated });
    await AsyncStorage.setItem(STORAGE_KEY_USER_STATES, JSON.stringify(updated));
  },

  setNotes: async (movieId: string, notes: string) => {
    const { userMovieStates } = get();
    const current = userMovieStates[movieId] || { movieId, watched: false };
    const updated = {
      ...userMovieStates,
      [movieId]: { ...current, notes },
    };
    set({ userMovieStates: updated });
    await AsyncStorage.setItem(STORAGE_KEY_USER_STATES, JSON.stringify(updated));
  },

  replaceMovies: async (newMovies: Movie[]) => {
    const { franchises } = get();
    const existingFranchiseIds = new Set(franchises.map((f) => f.id));
    const newFranchises: Franchise[] = [];
    for (const movie of newMovies) {
      const fId = movie.franchise.toLowerCase().replace(/\s+/g, '-');
      if (!existingFranchiseIds.has(fId)) {
        existingFranchiseIds.add(fId);
        newFranchises.push({ id: fId, name: movie.franchise });
      }
    }
    const updatedFranchises = [...franchises, ...newFranchises];
    set({ movies: newMovies, franchises: updatedFranchises });
    await Promise.all([
      AsyncStorage.setItem(STORAGE_KEY_MOVIES, JSON.stringify(newMovies)),
      AsyncStorage.setItem(STORAGE_KEY_FRANCHISES, JSON.stringify(updatedFranchises)),
    ]);
  },
}));
