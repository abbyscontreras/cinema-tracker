import axios from 'axios';

// NOTE: In production, store this in an environment variable / secrets manager.
// For local dev, users can set their own key in the app settings.
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

// Users should provide their own TMDB API key
let tmdbApiKey: string | null = null;

export function setTmdbApiKey(key: string) {
  tmdbApiKey = key;
}

export function getTmdbImageUrl(posterPath: string): string {
  return `${TMDB_IMAGE_BASE}${posterPath}`;
}

export async function searchMoviePoster(title: string, year?: string): Promise<string | null> {
  if (!tmdbApiKey) return null;
  try {
    const params: Record<string, string> = {
      api_key: tmdbApiKey,
      query: title,
      include_adult: 'false',
    };
    if (year) params.year = year;

    const response = await axios.get(`${TMDB_BASE_URL}/search/movie`, { params });
    const results = response.data?.results;
    if (results && results.length > 0 && results[0].poster_path) {
      return getTmdbImageUrl(results[0].poster_path);
    }
    return null;
  } catch (e) {
    console.error('TMDB search failed', e);
    return null;
  }
}

export async function fetchMovieDetails(tmdbId: number): Promise<{
  overview?: string;
  posterUrl?: string;
} | null> {
  if (!tmdbApiKey) return null;
  try {
    const response = await axios.get(`${TMDB_BASE_URL}/movie/${tmdbId}`, {
      params: { api_key: tmdbApiKey },
    });
    const data = response.data;
    return {
      overview: data.overview,
      posterUrl: data.poster_path ? getTmdbImageUrl(data.poster_path) : undefined,
    };
  } catch (e) {
    console.error('TMDB fetch details failed', e);
    return null;
  }
}
