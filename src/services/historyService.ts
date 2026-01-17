import AsyncStorage from '@react-native-async-storage/async-storage';

export interface GeneratedInvite {
  id: string;
  guestName: string;
  fileUri: string;
  createdAt: string; // ISO date string
}

const STORAGE_KEY = '@wedding_invites_history';

export const saveToHistory = async (invite: Omit<GeneratedInvite, 'id' | 'createdAt'>): Promise<void> => {
  try {
    const existingHistory = await getHistory();
    
    const newEntry: GeneratedInvite = {
      ...invite,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };

    const updatedHistory = [newEntry, ...existingHistory];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.error('Failed to save history:', error);
  }
};

export const getHistory = async (): Promise<GeneratedInvite[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Failed to fetch history:', error);
    return [];
  }
};

export const getHistoryCount = async (): Promise<number> => {
  const history = await getHistory();
  return history.length;
};

export const clearHistory = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear history:', error);
  }
};
