import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ConceptScreen } from '../screens/Concept/ConceptScreen';
import { FillBlankScreen } from '../screens/FillBlank/FillBlankScreen';
import { OnboardingScreen } from '../screens/Onboarding/OnboardingScreen';
import { QuestionScreen } from '../screens/Question/QuestionScreen';
import { StreakCelebrationScreen } from '../screens/StreakCelebration/StreakCelebrationScreen';
import { colors } from '../lib/theme';
import { useOnboardingStatus } from '../state/queries/useOnboardingStatus';
import { TabNavigator } from './TabNavigator';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  // App.tsx guarantees a session exists before this mounts, so this only
  // needs to decide which screen to land on, not whether to wait for auth.
  const onboardingStatus = useOnboardingStatus();

  if (onboardingStatus.isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.accent} />
      </View>
    );
  }

  return (
    <Stack.Navigator
      initialRouteName={onboardingStatus.data ? 'Main' : 'Onboarding'}
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.bg },
      }}
    >
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Main" component={TabNavigator} />
      <Stack.Screen name="Question" component={QuestionScreen} />
      <Stack.Screen name="FillBlank" component={FillBlankScreen} />
      <Stack.Screen name="Concept" component={ConceptScreen} />
      <Stack.Screen
        name="StreakCelebration"
        component={StreakCelebrationScreen}
        options={{ presentation: 'fullScreenModal' }}
      />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg,
  },
});
