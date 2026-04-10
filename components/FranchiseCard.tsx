import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Franchise } from '../types';
import { colors, spacing, radius, typography } from '../utils/theme';
import ProgressBar from './ProgressBar';

interface Props {
  franchise: Franchise;
  watched: number;
  total: number;
  onPress: () => void;
}

export default function FranchiseCard({ franchise, watched, total, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.75}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>{franchise.name.charAt(0)}</Text>
        </View>
        <View style={styles.titleContainer}>
          <Text style={styles.name} numberOfLines={1}>
            {franchise.name}
          </Text>
          {franchise.description ? (
            <Text style={styles.description} numberOfLines={2}>
              {franchise.description}
            </Text>
          ) : null}
        </View>
        <Text style={styles.arrow}>›</Text>
      </View>
      <ProgressBar watched={watched} total={total} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    marginHorizontal: spacing.md,
    marginVertical: spacing.sm,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  icon: {
    ...typography.h2,
    color: colors.text,
  },
  titleContainer: {
    flex: 1,
  },
  name: {
    ...typography.h3,
    color: colors.text,
  },
  description: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: 2,
  },
  arrow: {
    fontSize: 24,
    color: colors.textMuted,
    marginLeft: spacing.sm,
  },
});
