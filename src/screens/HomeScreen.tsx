import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import { CountdownTimer } from '../components/CountdownTimer';
import { DiyaGlow } from '../components/DiyaGlow';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { spacing } from '../theme/spacing';
import { getHistoryCount } from '../services/historyService';

export const HomeScreen = () => {
  const [totalInvites, setTotalInvites] = useState(0);

  useFocusEffect(
    useCallback(() => {
      getHistoryCount().then(setTotalInvites);
    }, [])
  );

  const handleCreateInvite = () => {
    router.push('/(wedding)/form');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <View style={styles.container}>
        {/* Pattern Background (if image available, otherwise fallback color) */}
        <View style={styles.background} />
        <DiyaGlow />
      
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.headerTitle}>The Wedding Celebration of</Text>
        
        <Text style={styles.coupleNames}>Smit and Mital</Text>
        
        <View style={styles.timerWrapper}>
          <CountdownTimer />
        </View>

        <View style={styles.statsCard}>
          <Text style={styles.statsLabel}>Total Invitations Created</Text>
          <Text style={styles.statsValue}>{totalInvites}</Text>
        </View>

        <View style={styles.spacer} />
{/* 
        <Text style={styles.subtext}>
          We can't wait to share our special day with you.
          Create your personalized invitation below.
        </Text> */}

        <TouchableOpacity 
          style={styles.button}
          onPress={handleCreateInvite}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Create My Invitation</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.background.secondary,
  },
  content: {
    flexGrow: 1,
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontFamily: fonts.titles,
    fontSize: fonts.sizes.lg,
    color: colors.maroon.primary,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  coupleNames: {
    fontFamily: fonts.names,
    fontSize: fonts.sizes.jumbo,
    color: colors.gold.dark,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: 80, // Adjust for script font
  },
  timerWrapper: {
    width: '100%',
    marginBottom: spacing.xl,
  },
  statsCard: {
    backgroundColor: colors.ivory.primary,
    padding: spacing.md,
    borderRadius: spacing.borderRadius.md,
    alignItems: 'center',
    width: '100%',
    maxWidth: 280,
    borderWidth: 1,
    borderColor: colors.gold.light,
    marginBottom: spacing.lg,
    ...spacing.shadows.sm,
  },
  statsLabel: {
    fontFamily: fonts.body,
    fontSize: fonts.sizes.sm,
    color: colors.text.secondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  statsValue: {
    fontFamily: fonts.titles,
    fontSize: fonts.sizes.xxl,
    color: colors.maroon.primary,
    marginTop: spacing.xs,
  },
  spacer: {
    height: spacing.md,
  },
  subtext: {
    fontFamily: fonts.body,
    fontSize: fonts.sizes.md,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: 24,
    maxWidth: 300,
  },
  button: {
    backgroundColor: colors.maroon.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: spacing.borderRadius.round,
    ...spacing.shadows.md,
    width: '100%',
    maxWidth: 280,
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: fonts.titles,
    fontSize: fonts.sizes.lg,
    color: colors.text.light,
    fontWeight: 'bold', // if font supports it
  }
});
