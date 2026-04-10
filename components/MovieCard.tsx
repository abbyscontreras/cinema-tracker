import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Movie, UserMovieState } from '../types';
import { colors, spacing, radius, typography } from '../utils/theme';

interface Props {
  movie: Movie;
  userState?: UserMovieState;
  onPress: () => void;
  onToggleWatched: () => void;
  index: number;
}

export default function MovieCard({ movie, userState, onPress, onToggleWatched, index }: Props) {
  const watched = userState?.watched ?? false;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.75}>
      <View style={styles.indexBadge}>
        <Text style={styles.indexText}>{index}</Text>
      </View>

      <View style={styles.posterContainer}>
        {movie.posterUrl ? (
          <Image source={{ uri: movie.posterUrl }} style={styles.poster} resizeMode="cover" />
        ) : (
          <View style={styles.posterPlaceholder}>
            <Text style={styles.posterPlaceholderText}>{movie.title.charAt(0)}</Text>
          </View>
        )}
      </View>

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {movie.title}
        </Text>
        <Text style={styles.meta}>
          {new Date(movie.releaseDate).getFullYear()} · {movie.primaryHero || movie.franchise}
        </Text>
        {movie.saga && <Text style={styles.saga}>{movie.saga}</Text>}
        {movie.teamUpLevel && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{movie.teamUpLevel}</Text>
          </View>
        )}
      </View>

      <TouchableOpacity style={styles.checkButton} onPress={onToggleWatched} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
        <View style={[styles.checkbox, watched && styles.checkboxChecked]}>
          {watched && <Text style={styles.checkmark}>✓</Text>}
        </View>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    marginHorizontal: spacing.md,
    marginVertical: spacing.xs,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  indexBadge: {
    width: 28,
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  indexText: {
    ...typography.label,
    color: colors.textMuted,
  },
  posterContainer: {
    marginRight: spacing.sm,
  },
  poster: {
    width: 52,
    height: 78,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceRaised,
  },
  posterPlaceholder: {
    width: 52,
    height: 78,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  posterPlaceholderText: {
    ...typography.h2,
    color: colors.textMuted,
  },
  info: {
    flex: 1,
    marginRight: spacing.sm,
  },
  title: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
    marginBottom: 2,
  },
  meta: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  saga: {
    ...typography.caption,
    color: colors.primary,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
  },
  badgeText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  checkButton: {
    padding: spacing.xs,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: radius.full,
    borderWidth: 2,
    borderColor: colors.unwatchedGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.watchedGreen,
    borderColor: colors.watchedGreen,
  },
  checkmark: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
});
