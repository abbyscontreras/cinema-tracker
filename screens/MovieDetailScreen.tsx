import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { useStore } from '../store/useStore';
import StarRating from '../components/StarRating';
import { colors, spacing, radius, typography } from '../utils/theme';
import { RootStackParamList } from '../types/navigation';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'MovieDetail'>;
  route: RouteProp<RootStackParamList, 'MovieDetail'>;
};

export default function MovieDetailScreen({ navigation, route }: Props) {
  const { movieId } = route.params;
  const { movies, userMovieStates, toggleWatched, setRating, setNotes } = useStore();
  const movie = movies.find((m) => m.id === movieId);
  const userState = userMovieStates[movieId];
  const [notesText, setNotesText] = useState(userState?.notes || '');
  const [isEditingNotes, setIsEditingNotes] = useState(false);

  if (!movie) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Movie not found.</Text>
      </SafeAreaView>
    );
  }

  const watched = userState?.watched ?? false;

  const handleSaveNotes = () => {
    setNotes(movieId, notesText);
    setIsEditingNotes(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      <View style={styles.navBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>‹ Back</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.posterSection}>
          {movie.posterUrl ? (
            <Image
              source={{ uri: movie.posterUrl }}
              style={styles.poster}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.posterPlaceholder}>
              <Text style={styles.posterPlaceholderText}>{movie.title.charAt(0)}</Text>
            </View>
          )}
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>{movie.title}</Text>

          <View style={styles.metaRow}>
            {movie.releaseDate ? (
              <Text style={styles.metaChip}>{new Date(movie.releaseDate).getFullYear()}</Text>
            ) : null}
            {movie.franchise ? (
              <Text style={styles.metaChip}>{movie.franchise}</Text>
            ) : null}
            {movie.saga ? (
              <Text style={[styles.metaChip, styles.metaChipAccent]}>{movie.saga}</Text>
            ) : null}
          </View>

          {movie.overview ? (
            <Text style={styles.overview}>{movie.overview}</Text>
          ) : null}

          <View style={styles.detailGrid}>
            {movie.primaryHero ? (
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Primary Hero</Text>
                <Text style={styles.detailValue}>{movie.primaryHero}</Text>
              </View>
            ) : null}
            {movie.teamUpLevel ? (
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Team-Up Level</Text>
                <Text style={styles.detailValue}>{movie.teamUpLevel}</Text>
              </View>
            ) : null}
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Release Order</Text>
              <Text style={styles.detailValue}>#{movie.chronologicalOrder}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Watch Status */}
          <View style={styles.watchSection}>
            <Text style={styles.sectionTitle}>Watch Status</Text>
            <TouchableOpacity
              style={[styles.watchButton, watched && styles.watchButtonWatched]}
              onPress={() => toggleWatched(movieId)}
            >
              <Text style={styles.watchButtonText}>
                {watched ? '✓ Watched' : 'Mark as Watched'}
              </Text>
            </TouchableOpacity>
            {watched && userState?.watchedDate ? (
              <Text style={styles.watchedDate}>
                Watched on {new Date(userState.watchedDate).toLocaleDateString()}
              </Text>
            ) : null}
          </View>

          {/* Rating */}
          <View style={styles.ratingSection}>
            <Text style={styles.sectionTitle}>Your Rating</Text>
            <StarRating
              rating={userState?.rating}
              onRate={(r) => setRating(movieId, r)}
            />
            {userState?.rating ? (
              <Text style={styles.ratingText}>{userState.rating}/5 stars</Text>
            ) : (
              <Text style={styles.ratingHint}>Tap to rate</Text>
            )}
          </View>

          {/* Notes */}
          <View style={styles.notesSection}>
            <View style={styles.notesTitleRow}>
              <Text style={styles.sectionTitle}>Notes</Text>
              <TouchableOpacity onPress={() => setIsEditingNotes(!isEditingNotes)}>
                <Text style={styles.editLink}>{isEditingNotes ? 'Cancel' : 'Edit'}</Text>
              </TouchableOpacity>
            </View>
            {isEditingNotes ? (
              <View>
                <TextInput
                  style={styles.notesInput}
                  value={notesText}
                  onChangeText={setNotesText}
                  multiline
                  placeholder="Add your thoughts..."
                  placeholderTextColor={colors.textMuted}
                  autoFocus
                />
                <TouchableOpacity style={styles.saveButton} onPress={handleSaveNotes}>
                  <Text style={styles.saveButtonText}>Save</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <Text style={styles.notesText}>
                {userState?.notes || 'No notes yet. Tap Edit to add some.'}
              </Text>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  navBar: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
  backButton: {},
  backText: {
    ...typography.h3,
    color: colors.primary,
  },
  scroll: {
    paddingBottom: spacing.xxl,
  },
  posterSection: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  poster: {
    width: 200,
    height: 300,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceRaised,
  },
  posterPlaceholder: {
    width: 200,
    height: 300,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  posterPlaceholderText: {
    fontSize: 72,
    color: colors.textMuted,
  },
  content: {
    paddingHorizontal: spacing.md,
  },
  title: {
    ...typography.h1,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  metaChip: {
    ...typography.caption,
    color: colors.textSecondary,
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  metaChipAccent: {
    color: colors.primary,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  overview: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  detailGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  detailItem: {
    alignItems: 'center',
  },
  detailLabel: {
    ...typography.caption,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  detailValue: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  watchSection: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.label,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: spacing.sm,
  },
  watchButton: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  watchButtonWatched: {
    backgroundColor: colors.watchedGreen,
    borderColor: colors.watchedGreen,
  },
  watchButtonText: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
  },
  watchedDate: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  ratingSection: {
    marginBottom: spacing.lg,
  },
  ratingText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  ratingHint: {
    ...typography.bodySmall,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  notesSection: {
    marginBottom: spacing.lg,
  },
  notesTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  editLink: {
    ...typography.body,
    color: colors.primary,
  },
  notesInput: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    ...typography.body,
    color: colors.text,
    minHeight: 100,
    borderWidth: 1,
    borderColor: colors.border,
    textAlignVertical: 'top',
  },
  saveButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    padding: spacing.sm,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  saveButtonText: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
  },
  notesText: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  errorText: {
    ...typography.body,
    color: colors.error,
    textAlign: 'center',
    marginTop: spacing.xxl,
  },
});
