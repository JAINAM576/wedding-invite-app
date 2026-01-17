import { Tabs } from 'expo-router';
import { colors } from '../../src/theme/colors';
import { fonts } from '../../src/theme/fonts';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function WeddingLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.background.primary,
        },
        headerTintColor: colors.maroon.primary,
        headerTitleStyle: {
          fontFamily: fonts.titles,
          fontSize: fonts.sizes.lg,
        },
        tabBarStyle: {
          backgroundColor: colors.ivory.primary,
          borderTopColor: colors.gold.light,
          elevation: 5,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: colors.maroon.primary,
        tabBarInactiveTintColor: colors.text.secondary,
        sceneStyle: {
          backgroundColor: colors.background.primary,
        },
      }}
    >
      <Tabs.Screen 
        name="index" 
        options={{ 
          title: 'Home',
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="heart" size={size} color={color} />
          ),
        }} 
      />
      <Tabs.Screen 
        name="history" 
        options={{ 
          title: 'History',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="time" size={size} color={color} />
          ),
        }} 
      />
      
      {/* Hide the modal/stack screens from the tab bar */}
      <Tabs.Screen name="form" options={{ href: null, headerShown: false }} />
      <Tabs.Screen name="preview" options={{ href: null, headerShown: false }} />
      <Tabs.Screen name="success" options={{ href: null, headerShown: false }} />
    </Tabs>
  );
}
