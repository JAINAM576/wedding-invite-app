import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Share } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import * as Sharing from 'expo-sharing';
import { ConfettiAnimation } from '../components/ConfettiAnimation';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { spacing } from '../theme/spacing';

export const SuccessScreen = () => {
  const { fileUri } = useLocalSearchParams();
  const uri = Array.isArray(fileUri) ? fileUri[0] : fileUri;

  const handleShare = async () => {
    if (!uri) return;
    
    // Check if sharing is available (Expo specific)
    const isAvailable = await Sharing.isAvailableAsync();
    
    if (isAvailable) {
      await Sharing.shareAsync(uri, {
        mimeType: 'application/pdf',
        dialogTitle: 'Share Wedding Invitation',
      });
    } else {
      // Fallback to stock Share but usually fails for local files on some platforms without intermediate handling
      try {
        await Share.share({
          message: 'Here is your wedding invitation!',
          url: uri, // iOS only usually
        });
      } catch (e) {
        console.log(e);
      }
    }
  };

  const handleCreateNew = () => {
   router.replace('/(wedding)');
  };


  return (
    <View style={styles.container}>
      <ConfettiAnimation />
      
      <View style={styles.content}>
        <Text style={styles.title}>Invitation Ready!</Text>
        
        <View style={styles.iconCircle}>
          <Text style={styles.checkmark}>✓</Text>
        </View>

        <Text style={styles.message}>
          Your personalized wedding invitation has been successfully generated.
        </Text>

        <View style={styles.spacer} />

        <TouchableOpacity style={styles.primaryButton} onPress={handleShare}>
          <Text style={styles.primaryButtonText}>Share Invitation</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.textButton} onPress={handleCreateNew}>
          <Text style={styles.textButtonText}>Create Another One</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    width: '100%',
    padding: spacing.xl,
    alignItems: 'center',
    zIndex: 10,
  },
  title: {
    fontFamily: fonts.titles,
    fontSize: fonts.sizes.xxl,
    color: colors.maroon.primary,
    marginBottom: spacing.xl,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.green.light,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
    ...spacing.shadows.lg,
  },
  checkmark: {
    fontSize: 50,
    color: '#fff',
  },
  message: {
    fontFamily: fonts.body,
    fontSize: fonts.sizes.md,
    textAlign: 'center',
    color: colors.text.secondary,
    marginBottom: spacing.xl,
  },
  spacer: {
    height: spacing.lg,
  },
  primaryButton: {
    backgroundColor: colors.gold.dark,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: spacing.borderRadius.round,
    width: '100%',
    alignItems: 'center',
    marginBottom: spacing.md,
    ...spacing.shadows.md,
  },
  primaryButtonText: {
    fontFamily: fonts.titles,
    fontSize: fonts.sizes.lg,
    color: colors.maroon.dark,
    fontWeight: 'bold',
  },
  textButton: {
    padding: spacing.md,
  },
  textButtonText: {
    fontFamily: fonts.body,
    color: colors.maroon.primary,
    textDecorationLine: 'underline',
  }
});
