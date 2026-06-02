/**
 * RestaurantStackNavigator
 *
 * Nested inside the HomeTab of MainTabNavigator.
 * This is the core content stack for the Home experience.
 *
 * Screens:
 *  - Home             → Restaurant feed list (default / no header)
 *  - RestaurantDetail → Detail view with SLIDE FROM RIGHT transition
 *  - Cart             → Cart view with MODAL SLIDE UP transition
 *
 * Key architecture decisions:
 *  1. We use @react-navigation/stack (NOT native-stack) because it gives us
 *     full control over CardStyleInterpolators for custom transitions.
 *  2. headerShown: false globally — we use our own <Header /> component inside
 *     each screen for consistent styling and custom back-label control.
 *  3. The tab bar is hidden for RestaurantDetail and Cart by the parent
 *     MainTabNavigator using getFocusedRouteNameFromRoute(). This avoids
 *     any CSS hacks and is the idiomatic React Navigation solution.
 */

import React from 'react';
import { createStackNavigator, CardStyleInterpolators, TransitionPresets } from '@react-navigation/stack';
import { RestaurantStackParamList } from '../types/navigation';
import { HomeScreen } from '../screens/home/HomeScreen';
import { RestaurantDetailScreen } from '../screens/restaurant/RestaurantDetailScreen';
import { CartScreen } from '../screens/cart/CartScreen';

const Stack = createStackNavigator<RestaurantStackParamList>();

export const RestaurantStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      {/* Home: default horizontal slide (platform native) */}
      <Stack.Screen
        name="Home"
        component={HomeScreen}
      />

      {/*
        RestaurantDetail: explicit SLIDE FROM RIGHT transition
        CardStyleInterpolators.forHorizontalIOS gives a smooth horizontal
        parallax-style push — same as iOS native navigation.
      */}
      <Stack.Screen
        name="RestaurantDetail"
        component={RestaurantDetailScreen}
        options={{
          cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
          gestureEnabled: true,
          gestureDirection: 'horizontal',
        }}
      />

      {/*
        Cart: MODAL SLIDE UP transition
        TransitionPresets.ModalPresentationIOS gives the characteristic
        iOS card-modal feel — sheet slides up from bottom of screen.
      */}
      <Stack.Screen
        name="Cart"
        component={CartScreen}
        options={{
          ...TransitionPresets.ModalPresentationIOS,
          cardOverlayEnabled: true,
          gestureEnabled: true,
        }}
      />
    </Stack.Navigator>
  );
};

export default RestaurantStackNavigator;
