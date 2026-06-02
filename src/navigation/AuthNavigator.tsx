/**
 * AuthNavigator
 *
 * A simple Stack Navigator that handles the unauthenticated flow.
 *
 * Screens:
 *  - Onboarding  (initial screen, no header)
 *  - Login       (navigated to from Onboarding)
 *
 * Notes:
 *  - screenOptions headerShown: false keeps the UI clean — we use custom headers.
 *  - Both screens use a fade transition for a smooth onboarding feel.
 */

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { CardStyleInterpolators } from '@react-navigation/stack';
import { AuthStackParamList } from '../types/navigation';
import { OnboardingScreen } from '../screens/onboarding/OnboardingScreen';
import { LoginScreen } from '../screens/auth/LoginScreen';

const Stack = createStackNavigator<AuthStackParamList>();

export const AuthNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        // Fade transition for the entire auth flow — feels lighter than a slide
        cardStyleInterpolator: CardStyleInterpolators.forFadeFromCenter,
      }}
    >
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;
