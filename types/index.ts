export interface Movie {
  id: string;
  title: string;
  franchise: string;
  releaseDate: string; // ISO date string
  chronologicalOrder: number;
  saga?: string;
  teamUpLevel?: string;
  primaryHero?: string;
  posterUrl?: string;
  overview?: string;
  tmdbId?: number;
}

export interface Franchise {
  id: string;
  name: string;
  description?: string;
  coverUrl?: string;
}

export interface UserMovieState {
  movieId: string;
  watched: boolean;
  watchedDate?: string;
  rating?: number;
  notes?: string;
}

export type WatchOrder = 'release' | 'chronological' | 'custom';

export interface AppState {
  movies: Movie[];
  franchises: Franchise[];
  userMovieStates: Record<string, UserMovieState>;
}
