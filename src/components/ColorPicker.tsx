import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { fonts } from '../theme/fonts';

interface ColorPickerProps {
  selectedColor: string;
  onSelectColor: (color: string) => void;
}

const PRESET_COLORS = [
  { name: 'Maroon', value: colors.maroon.primary },
  { name: 'Gold', value: colors.gold.dark },
  { name: 'Green', value: colors.green.dark },
  { name: 'Ivory', value: '#D2B48C' }, // Darker ivory for visibility on light bg
  { name: 'Black', value: '#000000' },
  { name: 'Navy', value: '#000080' },
];

export const ColorPicker = ({ selectedColor, onSelectColor }: ColorPickerProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Choose Color</Text>
      <View style={styles.swatches}>
        {PRESET_COLORS.map((color) => (
          <TouchableOpacity
            key={color.value}
            style={[
              styles.swatch,
              { backgroundColor: color.value },
              selectedColor === color.value && styles.selectedSwatch
            ]}
            onPress={() => onSelectColor(color.value)}
            accessibilityLabel={`Select ${color.name}`}
          />
        ))}
      </View>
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
  swatches: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  swatch: {
    width: 40,
    height: 40,
    borderRadius: spacing.borderRadius.round,
    borderWidth: 2,
    borderColor: 'transparent',
    ...spacing.shadows.sm,
  },
  selectedSwatch: {
    borderColor: colors.gold.primary,
    transform: [{ scale: 1.1 }],
    ...spacing.shadows.md,
  }
});
