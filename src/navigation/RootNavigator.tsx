/**
 * RootNavigator
 *
 * The top-level navigator of the entire application.
 * It reads auth state from AuthContext and conditionally renders either:
 *   - AuthNavigator   (Onboarding → Login)   when the user is NOT authenticated
 *   - MainTabNavigator (Full App)             when the user IS authenticated
 *
 * Key architecture decisions:
 *
 * 1. CONDITIONAL NAVIGATION via state (not useEffect):
 *    We render different navigators based on `isAuthenticated` from AuthContext.
 *    React Navigation automatically animates between them when the state changes.
 *    This is the recommended pattern — no manual navigation calls needed for
 *    auth transitions at the root level.
 *
 * 2. STATE PERSISTENCE:
 *    The NavigationContainer receives the `linking` config for deep link support.
 *    Navigation state is NOT explicitly persisted here because auth redirects
 *    must override any saved state (security requirement). The auth token
 *    itself is persisted in AsyncStorage by AuthContext.
 *
 * 3. LOADING STATE:
 *    While AsyncStorage is being checked on startup (isLoading=true), we render
 *    a simple splash-like loading view. This prevents a flash of the wrong
 *    navigator before auth status is confirmed.
 *
 * Programmatic navigation methods demonstrated across the app:
 *   navigate()  → HomeScreen, OnboardingScreen, SearchScreen
 *   goBack()    → RestaurantDetailScreen, CartScreen
 *   replace()   → LoginScreen (after successful login)
 *   reset()     → CustomDrawerContent (after logout)
 */

import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';
import { AuthNavigator } from './AuthNavigator';
import { MainTabNavigator } from './MainTabNavigator';
import { linking } from './linking';
import { useAuth } from '../context/AuthContext';
import { COLORS } from '../constants/theme';

const RootStack = createStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  const { isAuthenticated, isLoading } = useAuth();

  // While AsyncStorage is being read, show a loading indicator
  // This prevents the app from briefly flashing the wrong navigator
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer linking={linking}>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          /*
           * AUTHENTICATED: render Main App
           * When isAuthenticated flips from false → true (after login),
           * React Navigation smoothly transitions to the MainApp screen.
           */
          <RootStack.Screen name="MainApp" component={MainTabNavigator} />
        ) : (
          /*
           * UNAUTHENTICATED: render Auth Flow
           * When isAuthenticated flips from true → false (after logout),
           * React Navigation transitions back to the Auth screen.
           * The reset() in CustomDrawerContent reinforces this by wiping
           * the navigation history entirely.
           */
          <RootStack.Screen name="Auth" component={AuthNavigator} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
});

export default RootNavigator;
