import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, radius, typography } from '../utils/theme';

interface Segment {
  label: string;
  value: string;
}

interface Props {
  segments: Segment[];
  selectedValue: string;
  onSelect: (value: string) => void;
}

export default function SegmentedControl({ segments, selectedValue, onSelect }: Props) {
  return (
    <View style={styles.container}>
      {segments.map((seg) => {
        const isSelected = seg.value === selectedValue;
        return (
          <TouchableOpacity
            key={seg.value}
            style={[styles.segment, isSelected && styles.segmentSelected]}
            onPress={() => onSelect(seg.value)}
            activeOpacity={0.7}
          >
            <Text style={[styles.label, isSelected && styles.labelSelected]}>{seg.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.md,
    padding: 3,
    marginHorizontal: spacing.md,
    marginVertical: spacing.sm,
  },
  segment: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
    alignItems: 'center',
  },
  segmentSelected: {
    backgroundColor: colors.primary,
  },
  label: {
    ...typography.label,
    color: colors.textSecondary,
    textTransform: 'uppercase',
  },
  labelSelected: {
    color: colors.text,
  },
});
