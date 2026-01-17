import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert, Platform } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import * as FileSystem from 'expo-file-system/legacy';
import * as IntentLauncher from 'expo-intent-launcher';
import { generateInvitationPDF } from '../services/pdfService';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { fonts } from '../theme/fonts';

export default function PreviewScreen() {
  const params = useLocalSearchParams();
  
  // Get parameters - either URI or generation params
  const pdfUri = Array.isArray(params.pdfUri) ? params.pdfUri[0] : params.pdfUri;
  const guestName = Array.isArray(params.guestName) ? params.guestName[0] : params.guestName;
  const fontName = Array.isArray(params.fontName) ? params.fontName[0] : params.fontName;
  const color = Array.isArray(params.color) ? params.color[0] : params.color;

  const [uri, setUri] = useState<string>(pdfUri || '');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    initializePDF();
  }, []);

  const initializePDF = async () => {
    try {
      setLoading(true);
      
      // If we have generation params, generate the PDF
      if (guestName && fontName && color && !pdfUri) {
        console.log('Generating PDF with params:', { guestName, fontName, color });
        setIsGenerating(true);
        
        const generatedUri = await generateInvitationPDF({
          guestName,
          fontName,
          color,
        });
        
        console.log('PDF Generated at:', generatedUri);
        setUri(generatedUri);
        setIsGenerating(false);
        setLoading(false);
      } 
      // Otherwise use the provided URI
      else if (pdfUri) {
        console.log('Using provided URI:', pdfUri);
        setLoading(false);
      } else {
        setError('No PDF data provided');
        setLoading(false);
      }
    } catch (err: any) {
      console.error('Error initializing PDF:', err);
      setError(`Failed to load PDF: ${err.message}`);
      setLoading(false);
      setIsGenerating(false);
    }
  };

  const handlePreviewPDF = async () => {
    try {
      if (!uri) {
        Alert.alert('Error', 'No PDF available to preview');
        return;
      }

      // Normalize the URI
      let fileUri = uri;
      if (!uri.startsWith('file://')) {
        fileUri = `file://${uri}`;
      }

      if (Platform.OS === 'android') {
        // Get content URI for the file
        const contentUri = await FileSystem.getContentUriAsync(fileUri);
        
        // Open with Android's default PDF viewer
        await IntentLauncher.startActivityAsync('android.intent.action.VIEW', {
          data: contentUri,
          flags: 1, // FLAG_GRANT_READ_URI_PERMISSION
          type: 'application/pdf',
        });
      } else {
        // For iOS, we'll need a different approach
        Alert.alert('Preview', 'PDF preview is currently only available on Android');
      }
    } catch (err: any) {
      console.error('Error previewing PDF:', err);
      Alert.alert('Error', `Failed to preview PDF: ${err.message}`);
    }
  };

  const handleConfirm = () => {
    router.push({
      pathname: '/(wedding)/success',
      params: { fileUri: uri }
    });
  };

  const handleEdit = () => {
    router.back();
  };

  // Loading State
  if (loading || isGenerating) {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>
          {isGenerating ? 'Creating Your Invitation' : 'Loading Preview'}
        </Text>
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.maroon.primary} />
          <Text style={styles.loadingText}>
            {isGenerating ? 'Generating PDF...' : 'Loading PDF...'}
          </Text>
          {guestName && (
            <Text style={styles.debugText}>For: {guestName}</Text>
          )}
        </View>
      </View>
    );
  }

  // Error State
  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Preview Invitation</Text>
        <View style={styles.center}>
          <Text style={styles.errorText}>{error}</Text>
          {uri && <Text style={styles.debugText}>URI: {uri}</Text>}
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.retryButton} onPress={initializePDF}>
              <Text style={styles.retryButtonText}>Retry</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.backButton} onPress={handleEdit}>
              <Text style={styles.backButtonText}>Go Back</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  // Success - Show Preview Options
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Preview Invitation</Text>

      <View style={styles.content}>
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>✓ PDF Generated Successfully!</Text>
          {guestName && (
            <Text style={styles.infoText}>Guest: {guestName}</Text>
          )}
          <Text style={styles.infoSubtext}>
            Your invitation is ready. Tap the button below to preview it.
          </Text>
        </View>

        <TouchableOpacity style={styles.previewButton} onPress={handlePreviewPDF}>
          <Text style={styles.previewButtonText}>📄 Preview PDF</Text>
        </TouchableOpacity>

        <Text style={styles.helpText}>
          This will open the PDF in your device's built-in PDF viewer
        </Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.secondaryButton} onPress={handleEdit}>
          <Text style={styles.secondaryButtonText}>Go Back & Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.primaryButton} onPress={handleConfirm}>
          <Text style={styles.primaryButtonText}>Looks Good!</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  header: {
    fontFamily: fonts.titles,
    fontSize: fonts.sizes.lg,
    color: colors.maroon.primary,
    textAlign: 'center',
    padding: spacing.md,
    paddingTop: spacing.xl,
  },
  infoCard: {
    backgroundColor: colors.background.primary,
    borderRadius: spacing.borderRadius.md,
    padding: spacing.xl,
    marginBottom: spacing.xl,
    borderWidth: 2,
    borderColor: colors.gold.light,
    width: '100%',
    ...spacing.shadows.md,
  },
  infoTitle: {
    fontFamily: fonts.titles,
    fontSize: fonts.sizes.lg,
    color: colors.maroon.primary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  infoText: {
    fontFamily: fonts.body,
    fontSize: fonts.sizes.md,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  infoSubtext: {
    fontFamily: fonts.body,
    fontSize: fonts.sizes.sm,
    color: colors.text.secondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  previewButton: {
    backgroundColor: colors.maroon.primary,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl * 2,
    borderRadius: spacing.borderRadius.round,
    marginBottom: spacing.md,
    ...spacing.shadows.lg,
  },
  previewButtonText: {
    color: colors.text.light,
    fontFamily: fonts.titles,
    fontSize: fonts.sizes.lg,
    textAlign: 'center',
  },
  helpText: {
    fontFamily: fonts.body,
    fontSize: fonts.sizes.xs,
    color: colors.text.secondary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  loadingText: {
    marginTop: spacing.md,
    fontFamily: fonts.body,
    fontSize: fonts.sizes.md,
    color: colors.text.secondary,
  },
  debugText: {
    marginTop: spacing.sm,
    fontFamily: fonts.body,
    fontSize: fonts.sizes.sm,
    color: colors.text.secondary,
    textAlign: 'center',
    paddingHorizontal: spacing.md,
  },
  errorText: {
    fontFamily: fonts.body,
    fontSize: fonts.sizes.md,
    color: colors.error,
    textAlign: 'center',
    marginBottom: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  retryButton: {
    backgroundColor: colors.maroon.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: spacing.borderRadius.round,
  },
  retryButtonText: {
    color: colors.text.light,
    fontFamily: fonts.titles,
    fontSize: fonts.sizes.md,
  },
  backButton: {
    backgroundColor: colors.ivory.dark,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: spacing.borderRadius.round,
    borderWidth: 1,
    borderColor: colors.maroon.primary,
  },
  backButtonText: {
    color: colors.maroon.primary,
    fontFamily: fonts.body,
    fontSize: fonts.sizes.md,
    fontWeight: 'bold',
  },
  footer: {
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.background.primary,
    borderTopWidth: 1,
    borderTopColor: colors.gold.light,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: colors.maroon.primary,
    padding: spacing.md,
    borderRadius: spacing.borderRadius.round,
    alignItems: 'center',
    marginLeft: spacing.sm,
    ...spacing.shadows.md,
  },
  primaryButtonText: {
    color: colors.text.light,
    fontFamily: fonts.titles,
    fontSize: fonts.sizes.md,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: colors.ivory.dark,
    padding: spacing.md,
    borderRadius: spacing.borderRadius.round,
    alignItems: 'center',
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.maroon.primary,
  },
  secondaryButtonText: {
    color: colors.maroon.primary,
    fontFamily: fonts.body,
    fontWeight: 'bold',
  }
});