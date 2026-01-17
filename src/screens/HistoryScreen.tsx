import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';
import * as Sharing from 'expo-sharing';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { spacing } from '../theme/spacing';
import { getHistory, GeneratedInvite } from '../services/historyService';

export const HistoryScreen = () => {
  const [history, setHistory] = useState<GeneratedInvite[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  // Load history whenever screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [])
  );

  const loadHistory = async () => {
    const data = await getHistory();
    setHistory(data);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadHistory();
    setRefreshing(false);
  };

  const handleShare = async (u: string) => {
    const isAvailable = await Sharing.isAvailableAsync();
    if (isAvailable) {
      await Sharing.shareAsync(u);
    }
  };

  const renderItem = ({ item }: { item: GeneratedInvite }) => (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.guestName}>{item.guestName}</Text>
        <Text style={styles.date}>{new Date(item.createdAt).toLocaleDateString()}</Text>
      </View>
      
      <TouchableOpacity 
        style={styles.actionButton}
        onPress={() => handleShare(item.fileUri)}
      >
        <Text style={styles.actionText}>Share</Text>
      </TouchableOpacity>
    </View>
  );

  const EmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No invitations generated yet.</Text>
      <Text style={styles.emptySubText}>Go to Home to create your first one!</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <View style={styles.container}>
      <Text style={styles.header}>Invitation History ({history.length})</Text>
      
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.maroon.primary]} />
        }
        ListEmptyComponent={EmptyState}
      />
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
  header: {
    fontFamily: fonts.titles,
    fontSize: fonts.sizes.xl,
    color: colors.maroon.primary,
    padding: spacing.lg,
    textAlign: 'center',
    backgroundColor: colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: colors.gold.light,
  },
  listContent: {
    padding: spacing.md,
    paddingBottom: 100, // Extra space for bottom tab
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: spacing.borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...spacing.shadows.sm,
    borderLeftWidth: 4,
    borderLeftColor: colors.gold.primary,
  },
  info: {
    flex: 1,
  },
  guestName: {
    fontFamily: fonts.names,
    fontSize: fonts.sizes.lg,
    color: colors.maroon.dark,
    marginBottom: 4,
  },
  date: {
    fontFamily: fonts.body,
    fontSize: fonts.sizes.xs,
    color: colors.text.secondary,
  },
  actionButton: {
    backgroundColor: colors.ivory.dark,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: spacing.borderRadius.round,
    borderWidth: 1,
    borderColor: colors.gold.dark,
  },
  actionText: {
    fontFamily: fonts.body,
    fontSize: fonts.sizes.xs,
    color: colors.maroon.primary,
    fontWeight: 'bold',
  },
  emptyContainer: {
    padding: spacing.xl,
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  emptyText: {
    fontFamily: fonts.titles,
    fontSize: fonts.sizes.lg,
    color: colors.text.secondary,
    marginBottom: spacing.sm,
  },
  emptySubText: {
    fontFamily: fonts.body,
    fontSize: fonts.sizes.sm,
    color: colors.text.secondary,
  }
});
