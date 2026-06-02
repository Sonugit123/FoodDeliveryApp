/**
 * Deep Linking Configuration
 *
 * Scheme: foodapp://
 *
 * Supported URLs:
 *  - foodapp://restaurant/123  → Opens RestaurantDetailScreen with id=123
 *  - foodapp://login           → Opens LoginScreen (when not authenticated)
 *
 * To test on iOS Simulator:
 *   xcrun simctl openurl booted "foodapp://restaurant/1"
 *
 * To test on Android Emulator:
 *   adb shell am start -W -a android.intent.action.VIEW -d "foodapp://restaurant/1"
 *
 * The linking config mirrors the full nested navigator structure so React Navigation
 * can resolve deep links regardless of how many navigators are stacked.
 */

import { LinkingOptions } from '@react-navigation/native';
import { RootStackParamList } from '../types/navigation';

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['foodapp://'],

  config: {
    screens: {
      // Auth stack
      Auth: {
        screens: {
          Onboarding: 'onboarding',
          Login: 'login',
        },
      },

      // Main app — must mirror the full nesting: Tab → Stack → Screen
      MainApp: {
        screens: {
          HomeTab: {
            screens: {
              Home: 'home',
              // foodapp://restaurant/123
              RestaurantDetail: 'restaurant/:restaurantId',
              Cart: 'cart',
            },
          },
          SearchTab: 'search',
          OrdersTab: 'orders',
          ProfileTab: {
            screens: {
              MyOrders: 'profile',
              Settings: 'settings',
              Help: 'help',
            },
          },
        },
      },
    },
  },
};
