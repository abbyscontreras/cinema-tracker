import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { useStore } from '../store/useStore';
import { parseCSV, parseJSON } from '../services/parser';
import { Movie } from '../types';
import { colors, spacing, radius, typography } from '../utils/theme';

type InputFormat = 'csv' | 'json';

export default function ImportScreen() {
  const { addMovies } = useStore();
  const [format, setFormat] = useState<InputFormat>('json');
  const [inputText, setInputText] = useState('');
  const [parsed, setParsed] = useState<Movie[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const handleParse = () => {
    setError(null);
    setParsed(null);
    setSaved(false);
    try {
      const movies = format === 'csv' ? parseCSV(inputText) : parseJSON(inputText);
      if (movies.length === 0) {
        setError('No valid movies found in input.');
        return;
      }
      setParsed(movies);
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : 'Parse error';
      setError(message);
    }
  };

  const handleSave = async () => {
    if (!parsed) return;
    await addMovies(parsed);
    setSaved(true);
    setParsed(null);
    setInputText('');
    Alert.alert('Success', `${parsed.length} movies imported!`);
  };

  const placeholderText =
    format === 'json'
      ? `[
  {
    "title": "Iron Man",
    "franchise": "MCU",
    "releaseDate": "2008-05-02",
    "chronologicalOrder": 2
  }
]`
      : `title,franchise,releaseDate,chronologicalOrder,primaryHero
Iron Man,MCU,2008-05-02,2,Iron Man`;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.title}>Import Movies</Text>
          <Text style={styles.subtitle}>Paste CSV or JSON to add movies to your library</Text>
        </View>

        {/* Format selector */}
        <View style={styles.formatRow}>
          {(['json', 'csv'] as InputFormat[]).map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.formatButton, format === f && styles.formatButtonActive]}
              onPress={() => {
                setFormat(f);
                setParsed(null);
                setError(null);
              }}
            >
              <Text style={[styles.formatText, format === f && styles.formatTextActive]}>
                {f.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          multiline
          placeholder={placeholderText}
          placeholderTextColor={colors.textMuted}
          autoCapitalize="none"
          autoCorrect={false}
        />

        <TouchableOpacity
          style={[styles.parseButton, !inputText.trim() && styles.parseButtonDisabled]}
          onPress={handleParse}
          disabled={!inputText.trim()}
        >
          <Text style={styles.parseButtonText}>Parse</Text>
        </TouchableOpacity>

        {error ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>⚠ {error}</Text>
          </View>
        ) : null}

        {parsed && parsed.length > 0 ? (
          <View style={styles.preview}>
            <Text style={styles.previewTitle}>{parsed.length} movies found</Text>
            {parsed.slice(0, 10).map((m) => (
              <View key={m.id} style={styles.previewItem}>
                <Text style={styles.previewMovieTitle}>{m.title}</Text>
                <Text style={styles.previewMeta}>
                  {m.franchise} · {m.releaseDate ? new Date(m.releaseDate).getFullYear() : '?'}
                </Text>
              </View>
            ))}
            {parsed.length > 10 ? (
              <Text style={styles.moreText}>...and {parsed.length - 10} more</Text>
            ) : null}
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>Save to Library</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {/* Instructions */}
        <View style={styles.instructions}>
          <Text style={styles.instructionsTitle}>CSV Format</Text>
          <Text style={styles.instructionsText}>
            Required columns: title, franchise, releaseDate, chronologicalOrder{'\n'}
            Optional: saga, teamUpLevel, primaryHero, posterUrl
          </Text>
          <Text style={[styles.instructionsTitle, { marginTop: spacing.sm }]}>JSON Format</Text>
          <Text style={styles.instructionsText}>
            Array of objects with: title, franchise, releaseDate, chronologicalOrder{'\n'}
            Optional: id, saga, teamUpLevel, primaryHero, posterUrl, overview, tmdbId
          </Text>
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
  scroll: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  header: {
    marginBottom: spacing.lg,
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
  formatRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  formatButton: {
    flex: 1,
    padding: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  formatButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  formatText: {
    ...typography.label,
    color: colors.textSecondary,
  },
  formatTextActive: {
    color: colors.text,
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    ...typography.body,
    color: colors.text,
    minHeight: 180,
    borderWidth: 1,
    borderColor: colors.border,
    textAlignVertical: 'top',
    fontFamily: 'monospace',
    marginBottom: spacing.md,
  },
  parseButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  parseButtonDisabled: {
    opacity: 0.4,
  },
  parseButtonText: {
    ...typography.body,
    color: colors.text,
    fontWeight: '700',
  },
  errorBox: {
    backgroundColor: '#2D0A0A',
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.error,
  },
  errorText: {
    ...typography.body,
    color: colors.error,
  },
  preview: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  previewTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  previewItem: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: spacing.sm,
  },
  previewMovieTitle: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
  },
  previewMeta: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: 2,
  },
  moreText: {
    ...typography.bodySmall,
    color: colors.textMuted,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  saveButton: {
    backgroundColor: colors.success,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  saveButtonText: {
    ...typography.body,
    color: colors.text,
    fontWeight: '700',
  },
  instructions: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: spacing.md,
  },
  instructionsTitle: {
    ...typography.label,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  instructionsText: {
    ...typography.bodySmall,
    color: colors.textMuted,
    lineHeight: 20,
  },
});
