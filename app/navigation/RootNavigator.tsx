import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { FillBlankScreen } from '../screens/FillBlank/FillBlankScreen';
import { OnboardingScreen } from '../screens/Onboarding/OnboardingScreen';
import { QuestionScreen } from '../screens/Question/QuestionScreen';
import { StreakCelebrationScreen } from '../screens/StreakCelebration/StreakCelebrationScreen';
import { colors } from '../lib/theme';
import { TabNavigator } from './TabNavigator';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Onboarding"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.bg },
      }}
    >
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Main" component={TabNavigator} />
      <Stack.Screen name="Question" component={QuestionScreen} />
      <Stack.Screen name="FillBlank" component={FillBlankScreen} />
      <Stack.Screen
        name="StreakCelebration"
        component={StreakCelebrationScreen}
        options={{ presentation: 'fullScreenModal' }}
      />
    </Stack.Navigator>
  );
}
