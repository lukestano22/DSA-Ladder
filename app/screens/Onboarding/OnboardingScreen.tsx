import { useState } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { usePostHog } from 'posthog-react-native';

import { scheduleStreakReminder } from '../../lib/notifications';
import type { RootStackParamList } from '../../navigation/types';
import { useCompleteOnboarding } from '../../state/queries/useCompleteOnboarding';
import { GOALS, GoalStep, type GoalId } from './GoalStep';
import { PlacementOfferStep } from './PlacementOfferStep';
import { WelcomeStep } from './WelcomeStep';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

type Step = 'welcome' | 'goal' | 'placementOffer';

export function OnboardingScreen({ navigation }: Props) {
  const [step, setStep] = useState<Step>('welcome');
  const [selectedGoal, setSelectedGoal] = useState<GoalId | null>(null);
  const completeOnboarding = useCompleteOnboarding();
  const posthog = usePostHog();

  const goalMinutes = GOALS.find((goal) => goal.id === selectedGoal)?.minutes ?? GOALS[1].minutes;

  const handleSkipPlacement = () => {
    completeOnboarding.mutate(goalMinutes);
    scheduleStreakReminder().catch((error) => console.error('Failed to schedule streak reminder:', error));
    posthog.capture('onboarding_completed', { goalMinutes, tookPlacementQuiz: false });
    navigation.replace('Main', { screen: 'Home' });
  };

  const handleStartPlacement = () => {
    completeOnboarding.mutate(goalMinutes);
    scheduleStreakReminder().catch((error) => console.error('Failed to schedule streak reminder:', error));
    posthog.capture('onboarding_completed', { goalMinutes, tookPlacementQuiz: true });
    navigation.replace('Question', { isPlacement: true, questionIndex: 0 });
  };

  if (step === 'welcome') {
    return <WelcomeStep onNext={() => setStep('goal')} />;
  }

  if (step === 'goal') {
    return <GoalStep selectedGoal={selectedGoal} onSelect={setSelectedGoal} onNext={() => setStep('placementOffer')} />;
  }

  return <PlacementOfferStep onStart={handleStartPlacement} onSkip={handleSkipPlacement} />;
}
