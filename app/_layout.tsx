import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';
import { fontAssets } from '../src/theme/fonts';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    'PlayfairDisplay-Bold': fontAssets['PlayfairDisplay-Bold'],
    'GreatVibes-Regular': fontAssets['GreatVibes-Regular'],
    'Samarkan': fontAssets['Samarkan'],
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack>
        <Stack.Screen name="(wedding)" options={{ headerShown: false }} />
        {/* <Stack.Screen name="(wedding)/preview" options={{ headerShown: false }} />
        <Stack.Screen name="(wedding)/success" options={{ headerShown: false }} /> */}
        <Stack.Screen name="+not-found" />
      </Stack>
    </ThemeProvider>
  );
}
