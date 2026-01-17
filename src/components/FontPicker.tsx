import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { fonts, fontAssets } from '../theme/fonts';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

interface FontPickerProps {
  selectedFont: string;
  onSelectFont: (font: string) => void;
}

const AVAILABLE_FONTS = [
  { label: 'Great Vibes', value: 'GreatVibes-Regular' },
  { label: 'Playfair', value: 'PlayfairDisplay-Bold' },
  { label: 'Traditional', value: 'Samarkan' },
  { label: 'Modern', value: 'System' }, // Fallback using system font
];

export const FontPicker = ({ selectedFont, onSelectFont }: FontPickerProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Choose Font Style</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {AVAILABLE_FONTS.map((font) => (
          <TouchableOpacity
            key={font.value}
            style={[
              styles.card,
              selectedFont === font.value && styles.selectedCard
            ]}
            onPress={() => onSelectFont(font.value)}
          >
            <Text style={[
              styles.previewText, 
              { fontFamily: font.value !== 'System' ? font.value : undefined }
            ]}>
              Aa
            </Text>
            <Text style={[
              styles.fontName,
              selectedFont === font.value && styles.selectedFontName
            ]}>
              {font.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.md,
  },
  label: {
    fontFamily: fonts.body,
    fontSize: fonts.sizes.sm,
    color: colors.text.secondary,
    marginBottom: spacing.sm,
  },
  scrollContent: {
    paddingRight: spacing.md,
  },
  card: {
    width: 80,
    height: 80,
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
    borderWidth: 1,
    borderColor: colors.ivory.dark,
  },
  selectedCard: {
    borderColor: colors.maroon.primary,
    backgroundColor: colors.ivory.primary,
    borderWidth: 2,
    ...spacing.shadows.sm,
  },
  previewText: {
    fontSize: fonts.sizes.xl,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  fontName: {
    fontSize: 10,
    color: colors.text.secondary,
  },
  selectedFontName: {
    color: colors.maroon.primary,
    fontWeight: 'bold',
  }
});
