import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { fonts } from '../theme/fonts';

interface NamePreviewProps {
  name: string;
  font: string;
  color: string;
}

export const NamePreview = ({ name, font, color }: NamePreviewProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.content}>
          <Text style={styles.placeholder}>You are cordially invited</Text>
          
          <Text 
            style={[
              styles.nameText, 
              { 
                fontFamily: font !== 'System' ? font : undefined,
                color: color 
              }
            ]}
          >
            {name || 'Guest Name'}
          </Text>
          
          <Text style={styles.placeholder}>to celebrate with us</Text>
        </View>
        
        {/* Decorative borders or corners could be added here */}
        <View style={[styles.corner, styles.topLeft]} />
        <View style={[styles.corner, styles.topRight]} />
        <View style={[styles.corner, styles.bottomLeft]} />
        <View style={[styles.corner, styles.bottomRight]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.lg,
    alignItems: 'center',
  },
  card: {
    width: '100%',
    aspectRatio: 1.5,
    backgroundColor: colors.background.primary,
    borderRadius: spacing.borderRadius.lg,
    ...spacing.shadows.md,
    padding: spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gold.light,
  },
  content: {
    alignItems: 'center',
  },
  placeholder: {
    fontFamily: fonts.titles,
    color: colors.text.secondary,
    fontSize: fonts.sizes.sm,
    marginVertical: spacing.sm,
    fontStyle: 'italic',
  },
  nameText: {
    fontSize: fonts.sizes.xxl,
    textAlign: 'center',
    marginVertical: spacing.md,
  },
  corner: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderColor: colors.gold.primary,
  },
  topLeft: {
    top: 10,
    left: 10,
    borderTopWidth: 2,
    borderLeftWidth: 2,
  },
  topRight: {
    top: 10,
    right: 10,
    borderTopWidth: 2,
    borderRightWidth: 2,
  },
  bottomLeft: {
    bottom: 10,
    left: 10,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
  },
  bottomRight: {
    bottom: 10,
    right: 10,
    borderBottomWidth: 2,
    borderRightWidth: 2,
  }
});
