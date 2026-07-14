import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { DarkTheme, NavigationContainer, Theme as NavigationThemeType } from '@react-navigation/native';
import { QueryClientProvider } from '@tanstack/react-query';
import { useFonts as useSora, Sora_600SemiBold, Sora_700Bold } from '@expo-google-fonts/sora';
import { useFonts as useInter, Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from '@expo-google-fonts/inter';
import {
  useFonts as useJetBrainsMono,
  JetBrainsMono_400Regular,
  JetBrainsMono_500Medium,
} from '@expo-google-fonts/jetbrains-mono';

import NetInfo from '@react-native-community/netinfo';
import { PostHogProvider } from 'posthog-react-native';

import { RootNavigator } from './app/navigation/RootNavigator';
import { ensureSession } from './app/lib/auth';
import { flushPendingAttempts } from './app/lib/attemptSync';
import { syncContent } from './app/lib/contentSync';
import { hasCachedContent } from './app/lib/db';
import { colors } from './app/lib/theme';
import { queryClient } from './app/lib/queryClient';

const CONTENT_QUERY_KEYS = ['patternProgress', 'lessonQuestions', 'placementQuestions', 'reviewQuestions'];

SplashScreen.preventAutoHideAsync();

const navigationTheme: NavigationThemeType = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.bg,
    card: colors.bgRaised,
    text: colors.textPrimary,
    border: colors.border,
    primary: colors.accent,
  },
};

export default function App() {
  const [soraLoaded] = useSora({ Sora_600SemiBold, Sora_700Bold });
  const [interLoaded] = useInter({ Inter_400Regular, Inter_500Medium, Inter_600SemiBold });
  const [monoLoaded] = useJetBrainsMono({ JetBrainsMono_400Regular, JetBrainsMono_500Medium });

  const fontsLoaded = soraLoaded && interLoaded && monoLoaded;
  const [sessionReady, setSessionReady] = useState(false);

  useEffect(() => {
    async function bootstrap() {
      try {
        await ensureSession();
      } catch (error) {
        console.error('Failed to establish a session:', error);
      }

      // Content is small and changes rarely (Section 8) — once it's been
      // cached once, later launches don't need to wait on it, they just
      // refresh silently in the background. A first-ever launch has
      // nothing to show without it, so that one has to wait.
      const needsInitialSync = !hasCachedContent();
      const sync = syncContent()
        .then(() => {
          for (const key of CONTENT_QUERY_KEYS) {
            queryClient.invalidateQueries({ queryKey: [key] });
          }
        })
        .catch((error) => console.error('Content sync failed:', error));

      if (needsInitialSync) {
        await sync;
      }

      flushPendingAttempts().catch((error) => console.error('Attempt sync flush failed:', error));
      setSessionReady(true);
    }
    bootstrap();
  }, []);

  useEffect(() => {
    // Simple retry-on-reconnect (Section 8) — attempts are append-only, so
    // there's nothing to reconcile, just try sending whatever's queued.
    const unsubscribe = NetInfo.addEventListener((state) => {
      if (state.isConnected) {
        flushPendingAttempts().catch((error) => console.error('Attempt sync flush failed:', error));
      }
    });
    return unsubscribe;
  }, []);

  const appReady = fontsLoaded && sessionReady;

  const onLayoutRootView = useCallback(async () => {
    if (appReady) {
      await SplashScreen.hideAsync();
    }
  }, [appReady]);

  if (!appReady) {
    return null;
  }

  return (
    <GestureHandlerRootView style={styles.flex} onLayout={onLayoutRootView}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <NavigationContainer theme={navigationTheme}>
            {/* autocapture off: its screen-tracking hook needs a
                navigationRef wired to NavigationContainer, which is more
                plumbing than this needs — explicit capture() calls at the
                meaningful events (see screens) cover analytics instead. */}
            <PostHogProvider
              apiKey={process.env.EXPO_PUBLIC_POSTHOG_API_KEY}
              options={{ host: process.env.EXPO_PUBLIC_POSTHOG_HOST }}
              autocapture={false}
            >
              <View style={styles.flex}>
                <RootNavigator />
                <StatusBar style="light" />
              </View>
            </PostHogProvider>
          </NavigationContainer>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.bg,
  },
});
