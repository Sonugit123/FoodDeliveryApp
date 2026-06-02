/**
 * MainTabNavigator
 *
 * The root Bottom Tab Navigator for all authenticated screens.
 *
 * Tabs:
 *  1. HomeTab    → RestaurantStackNavigator (nested stack)
 *  2. SearchTab  → SearchScreen
 *  3. OrdersTab  → OrdersScreen  (shows badge when cart has items)
 *  4. ProfileTab → ProfileDrawerNavigator (nested drawer)
 *
 * Key architecture decisions:
 *
 * 1. HIDING THE TAB BAR (proper nested navigator solution):
 *    We use getFocusedRouteNameFromRoute() to inspect which screen is
 *    currently active inside the HomeTab stack. When it is 'RestaurantDetail'
 *    or 'Cart', we return tabBarStyle: { display: 'none' }.
 *    This is the officially recommended approach — no CSS position hacks,
 *    no global state, no layout jumps.
 *
 * 2. CART BADGE COUNT:
 *    The Orders tab shows a badge pulled from CartContext.badgeCount.
 *    This is a reactive value so the badge updates in real time as
 *    items are added/removed from the cart.
 *
 * 3. CUSTOM TAB BAR STYLING:
 *    tabBarStyle uses elevation/shadow for a floating premium feel.
 *    Active/inactive tints are tuned to match the brand palette.
 */

import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { getFocusedRouteNameFromRoute, RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { MainTabParamList } from '../types/navigation';
import { RestaurantStackNavigator } from './RestaurantStackNavigator';
import { SearchScreen } from '../screens/search/SearchScreen';
import { OrdersScreen } from '../screens/orders/OrdersScreen';
import { ProfileDrawerNavigator } from './ProfileDrawerNavigator';
import { useCart } from '../context/CartContext';
import { COLORS, SIZES } from '../constants/theme';

const Tab = createBottomTabNavigator<MainTabParamList>();

/**
 * Determines whether to hide the tab bar based on the active route
 * inside the HomeTab's nested RestaurantStackNavigator.
 *
 * Returns 'none' when on RestaurantDetail or Cart (detail screens),
 * and 'flex' for all other routes (i.e. when on Home).
 */
function getHomeTabBarVisibility(
  route: RouteProp<MainTabParamList, 'HomeTab'>
): 'flex' | 'none' {
  const routeName = getFocusedRouteNameFromRoute(route) ?? 'Home';
  const hiddenRoutes = ['RestaurantDetail', 'Cart'];
  return hiddenRoutes.includes(routeName) ? 'none' : 'flex';
}

export const MainTabNavigator = () => {
  const { badgeCount } = useCart();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textLight,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginBottom: Platform.OS === 'ios' ? 0 : 4,
        },
        tabBarStyle: {
          backgroundColor: COLORS.cardBackground,
          borderTopColor: COLORS.border,
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 84 : 64,
          paddingBottom: Platform.OS === 'ios' ? 28 : 8,
          paddingTop: 8,
          // Premium floating shadow
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.06,
          shadowRadius: 12,
          elevation: 10,
        },
      })}
    >
      {/* ─── HOME TAB ─────────────────────────────────────────────────────────
          Uses a nested RestaurantStackNavigator.
          Tab bar is conditionally hidden on RestaurantDetail and Cart screens.
      */}
      <Tab.Screen
        name="HomeTab"
        component={RestaurantStackNavigator}
        options={({ route }) => ({
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
          // ← THE PROPER NESTED NAVIGATOR SOLUTION for hiding the tab bar.
          // getFocusedRouteNameFromRoute inspects the child stack's active route
          // without requiring any CSS hacks or imperative setOptions calls.
          tabBarStyle: {
            display: getHomeTabBarVisibility(route),
            backgroundColor: COLORS.cardBackground,
            borderTopColor: COLORS.border,
            borderTopWidth: 1,
            height: Platform.OS === 'ios' ? 84 : 64,
            paddingBottom: Platform.OS === 'ios' ? 28 : 8,
            paddingTop: 8,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -4 },
            shadowOpacity: 0.06,
            shadowRadius: 12,
            elevation: 10,
          },
        })}
      />

      {/* ─── SEARCH TAB ───────────────────────────────────────────────────── */}
      <Tab.Screen
        name="SearchTab"
        component={SearchScreen}
        options={{
          tabBarLabel: 'Search',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search-outline" size={size} color={color} />
          ),
        }}
      />

      {/* ─── ORDERS TAB ───────────────────────────────────────────────────────
          Displays a numeric badge when the cart has items.
          badgeCount comes from CartContext — reactive, updates in real time.
      */}
      <Tab.Screen
        name="OrdersTab"
        component={OrdersScreen}
        options={{
          tabBarLabel: 'Orders',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="receipt-outline" size={size} color={color} />
          ),
          // Only show badge when there are items in the cart
          tabBarBadge: badgeCount > 0 ? badgeCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: COLORS.primary,
            color: COLORS.white,
            fontSize: 10,
            minWidth: 18,
          },
        }}
      />

      {/* ─── PROFILE TAB ──────────────────────────────────────────────────────
          Renders the nested ProfileDrawerNavigator instead of a plain screen.
          The Drawer can be opened by tapping the hamburger icon inside
          any of the profile screens.
      */}
      <Tab.Screen
        name="ProfileTab"
        component={ProfileDrawerNavigator}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
