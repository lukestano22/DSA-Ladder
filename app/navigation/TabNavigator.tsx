import { Feather } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { HomeScreen } from '../screens/Home/HomeScreen';
import { ProfileScreen } from '../screens/Profile/ProfileScreen';
import { ReviewScreen } from '../screens/Review/ReviewScreen';
import { colors } from '../lib/theme';
import type { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

const iconByRoute: Record<keyof TabParamList, keyof typeof Feather.glyphMap> = {
  Home: 'home',
  Review: 'refresh-cw',
  Profile: 'user',
};

export function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.bgRaised,
          borderTopColor: colors.border,
        },
        tabBarIcon: ({ color, size }) => (
          <Feather name={iconByRoute[route.name as keyof TabParamList]} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Review" component={ReviewScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
