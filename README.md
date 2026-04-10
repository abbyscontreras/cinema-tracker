# SagaTracker 🎬

A React Native (Expo) app for tracking cinematic universes — Marvel, Star Wars, Harry Potter, LOTR, and more.

## Features

- 🎬 **Browse Franchises** — See all cinematic universes with watch progress
- 📋 **Franchise Detail** — Toggle between Release Order, Chronological Order, and Custom Order
- 🎥 **Movie Detail** — Large poster, metadata, mark watched/unwatched, star rating, notes
- ⬇ **Import** — Paste CSV or JSON to bulk-import movies into your library
- 💾 **Persistent** — All data saved locally via AsyncStorage
- 🌑 **Dark Mode** — Clean dark-first UI

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native + Expo (~51) |
| Language | TypeScript |
| State | Zustand |
| Navigation | React Navigation v6 |
| Storage | AsyncStorage |
| Posters | TMDB API |

## Getting Started

```bash
npm install
npx expo start
```

Then press `i` for iOS simulator, `a` for Android, or `w` for web.

## Project Structure

```
├── App.tsx                    # Entry point
├── navigation/                # React Navigation setup
├── screens/                   # HomeScreen, FranchiseDetail, MovieDetail, Import
├── components/                # ProgressBar, MovieCard, FranchiseCard, StarRating, SegmentedControl
├── store/                     # Zustand store with AsyncStorage persistence
├── services/                  # TMDB API + CSV/JSON parser
├── data/                      # Seed data (33 MCU films)
├── types/                     # TypeScript interfaces
└── utils/                     # Theme, watch order sorting
```

## Seeded Data

Ships with the full **Marvel Cinematic Universe** (33 films, Infinity Saga + Multiverse Saga) including release dates, chronological order, primary hero, team-up level, and TMDB IDs for poster fetching.

## Importing Custom Franchises

### JSON Format
```json
[
  {
    "title": "A New Hope",
    "franchise": "Star Wars",
    "releaseDate": "1977-05-25",
    "chronologicalOrder": 4,
    "saga": "Original Trilogy",
    "primaryHero": "Luke Skywalker"
  }
]
```

### CSV Format
```csv
title,franchise,releaseDate,chronologicalOrder,saga,primaryHero
A New Hope,Star Wars,1977-05-25,4,Original Trilogy,Luke Skywalker
```
