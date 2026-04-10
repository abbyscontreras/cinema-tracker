import React, { useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useStore } from '../store/useStore';
import { MARVEL_FRANCHISE, MARVEL_MOVIES } from '../data/seedData';
import FranchiseCard from '../components/FranchiseCard';
import { colors, spacing, typography } from '../utils/theme';
import { RootStackParamList } from '../types/navigation';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'MainTabs'>;
};

export default function HomeScreen({ navigation }: Props) {
  const { franchises, movies, userMovieStates, isLoaded, loadFromStorage, addMovies, addFranchise } =
    useStore();

  useEffect(() => {
    loadFromStorage();
  }, []);

  useEffect(() => {
    if (isLoaded && franchises.length === 0) {
      // Seed with Marvel data on first launch
      addFranchise(MARVEL_FRANCHISE);
      addMovies(MARVEL_MOVIES);
    }
  }, [isLoaded]);

  if (!isLoaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <View style={styles.header}>
        <Text style={styles.title}>SagaTracker</Text>
        <Text style={styles.subtitle}>
          {franchises.length} {franchises.length === 1 ? 'universe' : 'universes'} · {movies.length} titles
        </Text>
      </View>
      <FlatList
        data={franchises}
        keyExtractor={(item) => item.id}
        renderItem={({ item: franchise }) => {
          const franchiseMovies = movies.filter((m) => m.franchise === franchise.name);
          const watchedCount = franchiseMovies.filter(
            (m) => userMovieStates[m.id]?.watched
          ).length;
          return (
            <FranchiseCard
              franchise={franchise}
              watched={watchedCount}
              total={franchiseMovies.length}
              onPress={() =>
                navigation.navigate('FranchiseDetail', { franchiseId: franchise.id })
              }
            />
          );
        }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No franchises yet.</Text>
            <Text style={styles.emptySubtext}>Import movies from the Import tab.</Text>
          </View>
        }
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loading: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  title: {
    ...typography.h1,
    color: colors.text,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  list: {
    paddingBottom: spacing.xxl,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: spacing.xxl,
  },
  emptyText: {
    ...typography.h3,
    color: colors.textSecondary,
  },
  emptySubtext: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.sm,
  },
});
