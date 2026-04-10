import { Movie } from '../types';

function generateId(title: string, franchise: string): string {
  return `${franchise.toLowerCase().replace(/\s+/g, '-')}_${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')}`;
}

/**
 * Parse CSV text into Movie objects.
 * Expected columns (order flexible, header required):
 * title, franchise, releaseDate, chronologicalOrder, saga, teamUpLevel, primaryHero, posterUrl
 */
export function parseCSV(csvText: string): Movie[] {
  const lines = csvText.trim().split('\n').filter((l) => l.trim());
  if (lines.length < 2) throw new Error('CSV must have a header row and at least one data row.');

  const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());

  const required = ['title', 'franchise', 'releasedate', 'chronologicalorder'];
  for (const req of required) {
    if (!headers.includes(req)) {
      throw new Error(`Missing required CSV column: ${req}`);
    }
  }

  const movies: Movie[] = [];
  for (let i = 1; i < lines.length; i++) {
    const values = splitCSVLine(lines[i]);
    if (values.length !== headers.length) continue;

    const row: Record<string, string> = {};
    headers.forEach((h, idx) => {
      row[h] = values[idx].trim();
    });

    const title = row['title'];
    const franchise = row['franchise'];
    if (!title || !franchise) continue;

    movies.push({
      id: generateId(title, franchise),
      title,
      franchise,
      releaseDate: row['releasedate'] || '',
      chronologicalOrder: parseFloat(row['chronologicalorder']) || 0,
      saga: row['saga'] || undefined,
      teamUpLevel: row['teamuplevel'] || undefined,
      primaryHero: row['primaryhero'] || undefined,
      posterUrl: row['posterurl'] || undefined,
    });
  }
  return movies;
}

function splitCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current);
  return result;
}

/**
 * Parse JSON text into Movie objects.
 * Accepts an array of movie objects.
 */
export function parseJSON(jsonText: string): Movie[] {
  const data = JSON.parse(jsonText);
  if (!Array.isArray(data)) throw new Error('JSON must be an array of movie objects.');

  return data
    .filter((item) => item.title && item.franchise)
    .map((item) => ({
      id: item.id || generateId(item.title, item.franchise),
      title: item.title,
      franchise: item.franchise,
      releaseDate: item.releaseDate || item.release_date || '',
      chronologicalOrder: Number(item.chronologicalOrder ?? item.chronological_order ?? 0),
      saga: item.saga,
      teamUpLevel: item.teamUpLevel ?? item.team_up_level,
      primaryHero: item.primaryHero ?? item.primary_hero,
      posterUrl: item.posterUrl ?? item.poster_url,
      overview: item.overview,
      tmdbId: item.tmdbId ?? item.tmdb_id,
    }));
}
