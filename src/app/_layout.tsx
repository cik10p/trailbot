import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { TripsProvider } from '@/context/trips-context';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useTheme } from '@/hooks/use-theme';

export default function RootLayout() {
  const scheme = useColorScheme();
  const theme = useTheme();
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;

  return (
    <ThemeProvider
      value={{
        ...base,
        colors: {
          ...base.colors,
          primary: theme.primary,
          background: theme.background,
          card: theme.background,
          text: theme.text,
          border: theme.border,
        },
      }}>
      <TripsProvider>
        <StatusBar style="auto" />
        <Stack
          screenOptions={{
            headerShadowVisible: false,
            headerTintColor: theme.primary,
            headerTitleStyle: { color: theme.text },
            headerStyle: { backgroundColor: theme.background },
            headerBackButtonDisplayMode: 'minimal',
            contentStyle: { backgroundColor: theme.background },
          }}>
          <Stack.Screen name="index" options={{ title: 'Trailbot', headerLargeTitleEnabled: true }} />
          <Stack.Screen name="trip/[id]" options={{ title: 'Trip' }} />
          <Stack.Screen name="new-trip" options={{ title: 'New Trip', presentation: 'modal' }} />
        </Stack>
      </TripsProvider>
    </ThemeProvider>
  );
}
