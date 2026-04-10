import { Movie, WatchOrder } from '../types';

export function sortMovies(movies: Movie[], order: WatchOrder): Movie[] {
  const sorted = [...movies];
  switch (order) {
    case 'release':
      return sorted.sort(
        (a, b) => new Date(a.releaseDate).getTime() - new Date(b.releaseDate).getTime()
      );
    case 'chronological':
      return sorted.sort((a, b) => a.chronologicalOrder - b.chronologicalOrder);
    case 'custom':
      // Custom order falls back to chronological until implemented
      return sorted.sort((a, b) => a.chronologicalOrder - b.chronologicalOrder);
    default:
      return sorted;
  }
}

export function getProgress(
  movieIds: string[],
  userStates: Record<string, { watched: boolean }>
): { watched: number; total: number; percentage: number } {
  const total = movieIds.length;
  const watched = movieIds.filter((id) => userStates[id]?.watched).length;
  return { watched, total, percentage: total > 0 ? watched / total : 0 };
}

export function getNextUnwatched(
  movies: Movie[],
  order: WatchOrder,
  userStates: Record<string, { watched: boolean }>
): Movie | null {
  const sorted = sortMovies(movies, order);
  return sorted.find((m) => !userStates[m.id]?.watched) || null;
}
