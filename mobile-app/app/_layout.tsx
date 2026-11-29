import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { AppProvider } from '@/state/AppState';

export default function RootLayout() {
  return (
    <AppProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="welcome" />
        <Stack.Screen name="permissions" />
        <Stack.Screen name="apps" />
        <Stack.Screen name="goals" />
        <Stack.Screen name="review" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="intervention" />
        <Stack.Screen name="throttling" />
      </Stack>
    </AppProvider>
  );
}
