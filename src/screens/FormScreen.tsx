import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { spacing } from '../theme/spacing';
import { NamePreview } from '../components/NamePreview';
import { FontPicker } from '../components/FontPicker';
import { ColorPicker } from '../components/ColorPicker';
import { isValidName, ValidationErrors } from '../utils/validations';
import { generateInvitationPDF } from '../services/pdfService';
import Ionicons from '@expo/vector-icons/Ionicons';

export const FormScreen = () => {
  const [guestName, setGuestName] = useState('');
  const [selectedFont, setSelectedFont] = useState(fonts.names);
  const [selectedColor, setSelectedColor] = useState(colors.maroon.primary);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleClose = () => {
    router.back();
  };

  const handleGenerate = async () => {
    if (!isValidName(guestName)) {
      Alert.alert('Error', ValidationErrors.EMPTY_NAME);
      return;
    }

    try {
      setIsGenerating(true);
      const uri = await generateInvitationPDF({
        guestName,
        fontName: selectedFont,
        color: selectedColor,
      });
   

    router.push({
    pathname: '/(wedding)/preview',
    params: {
      guestName: guestName,
      fontName: selectedFont,
      color: selectedColor,
    }
  });


    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to generate invitation. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
           <Ionicons name="close" size={24} color={colors.maroon.primary} />
        </TouchableOpacity>
        <Text style={styles.title}>Personalize Invite</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        
        <View style={styles.section}>
          <Text style={styles.label}>Guest Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Guest Name(s)"
            placeholderTextColor={colors.text.secondary}
            value={guestName}
            onChangeText={setGuestName}
            maxLength={100}
          />
        </View>

        <NamePreview 
          name={guestName} 
          font={selectedFont} 
          color={selectedColor} 
        />

        <FontPicker 
          selectedFont={selectedFont} 
          onSelectFont={setSelectedFont} 
        />

        <ColorPicker 
          selectedColor={selectedColor} 
          onSelectColor={setSelectedColor} 
        />

        <View style={styles.spacer} />

        <TouchableOpacity 
          style={[styles.button, isGenerating && styles.buttonDisabled]}
          onPress={handleGenerate}
          disabled={isGenerating}
        >
          {isGenerating ? (
            <ActivityIndicator color={colors.text.light} />
          ) : (
            <Text style={styles.buttonText}>Generate Invitation</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    backgroundColor: colors.ivory.primary,
    borderBottomWidth: 1,
    borderBottomColor: colors.gold.light,
  },
  closeButton: {
    padding: spacing.sm,
  },
  title: {
    fontFamily: fonts.titles,
    fontSize: fonts.sizes.lg,
    color: colors.maroon.primary,
  },
  placeholder: {
    width: 40,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },

  section: {
    marginBottom: spacing.md,
  },
  label: {
    fontFamily: fonts.body,
    fontSize: fonts.sizes.sm,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
  },
  input: {
    backgroundColor: colors.ivory.dark,
    borderWidth: 1,
    borderColor: colors.gold.primary,
    borderRadius: spacing.borderRadius.md,
    padding: spacing.md,
    fontSize: fonts.sizes.lg,
    color: colors.maroon.dark,
    fontFamily: fonts.body,
  },
  spacer: {
    height: spacing.xl,
  },
  button: {
    backgroundColor: colors.maroon.primary,
    paddingVertical: spacing.md,
    borderRadius: spacing.borderRadius.round,
    alignItems: 'center',
    ...spacing.shadows.md,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    fontFamily: fonts.titles,
    color: colors.text.light,
    fontSize: fonts.sizes.lg,
  }
});
