import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { useStore } from '../store/useStore';
import MovieCard from '../components/MovieCard';
import ProgressBar from '../components/ProgressBar';
import SegmentedControl from '../components/SegmentedControl';
import { colors, spacing, typography } from '../utils/theme';
import { sortMovies } from '../utils/watchOrder';
import { WatchOrder } from '../types';
import { RootStackParamList } from '../types/navigation';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'FranchiseDetail'>;
  route: RouteProp<RootStackParamList, 'FranchiseDetail'>;
};

const ORDER_SEGMENTS = [
  { label: 'Release', value: 'release' },
  { label: 'Chronological', value: 'chronological' },
  { label: 'Custom', value: 'custom' },
];

export default function FranchiseDetailScreen({ navigation, route }: Props) {
  const { franchiseId } = route.params;
  const { franchises, movies, userMovieStates, toggleWatched } = useStore();
  const [order, setOrder] = useState<WatchOrder>('release');

  const franchise = franchises.find((f) => f.id === franchiseId);
  const franchiseMovies = useMemo(
    () => movies.filter((m) => m.franchise === (franchise?.name || '')),
    [movies, franchise]
  );
  const sortedMovies = useMemo(
    () => sortMovies(franchiseMovies, order),
    [franchiseMovies, order]
  );

  const watchedCount = franchiseMovies.filter((m) => userMovieStates[m.id]?.watched).length;

  if (!franchise) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Franchise not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>‹ Back</Text>
        </TouchableOpacity>
        <Text style={styles.title} numberOfLines={1}>
          {franchise.name}
        </Text>
      </View>

      <FlatList
        data={sortedMovies}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            <View style={styles.progressSection}>
              <ProgressBar watched={watchedCount} total={franchiseMovies.length} />
            </View>
            <SegmentedControl
              segments={ORDER_SEGMENTS}
              selectedValue={order}
              onSelect={(v) => setOrder(v as WatchOrder)}
            />
          </View>
        }
        renderItem={({ item, index }) => (
          <MovieCard
            movie={item}
            userState={userMovieStates[item.id]}
            onPress={() => navigation.navigate('MovieDetail', { movieId: item.id })}
            onToggleWatched={() => toggleWatched(item.id)}
            index={index + 1}
          />
        )}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  backButton: {
    marginRight: spacing.sm,
  },
  backText: {
    ...typography.h3,
    color: colors.primary,
  },
  title: {
    ...typography.h2,
    color: colors.text,
    flex: 1,
  },
  progressSection: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
  list: {
    paddingBottom: spacing.xxl,
  },
  errorText: {
    ...typography.body,
    color: colors.error,
    textAlign: 'center',
    marginTop: spacing.xxl,
  },
});
