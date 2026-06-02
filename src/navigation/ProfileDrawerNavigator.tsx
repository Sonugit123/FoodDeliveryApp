/**
 * ProfileDrawerNavigator
 *
 * A Drawer Navigator nested inside the ProfileTab of MainTabNavigator.
 *
 * This demonstrates Drawer Navigation nested inside a Bottom Tab — a common
 * pattern in production apps where the Profile section has multiple sub-pages.
 *
 * Drawer Screens:
 *  - MyOrders   → Profile overview + stats (default screen)
 *  - Settings   → App preferences / toggles
 *  - Help       → FAQ / support content
 *
 * Key decisions:
 *  1. drawerContent uses our fully custom <CustomDrawerContent /> which
 *     renders a profile header (avatar, name, email) and a logout button
 *     that calls navigation.reset() on the root stack.
 *  2. drawerType="slide" gives a premium feel — the main content slides
 *     right as the drawer opens (vs "front" which overlays it).
 *  3. Icons are set per-screen via drawerIcon in screenOptions.
 *  4. Active tint matches our primary brand color for consistency.
 */

import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { DrawerParamList } from '../types/navigation';
import { MyOrdersScreen } from '../screens/profile/MyOrdersScreen';
import { SettingsScreen } from '../screens/profile/SettingsScreen';
import { HelpScreen } from '../screens/profile/HelpScreen';
import { CustomDrawerContent } from '../screens/drawer/CustomDrawerContent';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

const Drawer = createDrawerNavigator<DrawerParamList>();

export const ProfileDrawerNavigator = () => {
  return (
    <Drawer.Navigator
      // Fully custom drawer sidebar component
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,          // We render our own <Header /> in each screen
        drawerType: 'slide',         // Main content slides right when drawer opens
        drawerActiveTintColor: COLORS.primary,
        drawerInactiveTintColor: COLORS.textLight,
        drawerLabelStyle: {
          fontSize: SIZES.body2,
          fontWeight: '600',
          marginLeft: -12,           // Tighten label gap after icon
        },
        drawerStyle: {
          backgroundColor: COLORS.cardBackground,
          width: 280,
        },
        overlayColor: 'rgba(0,0,0,0.4)',
      }}
    >
      <Drawer.Screen
        name="MyOrders"
        component={MyOrdersScreen}
        options={{
          drawerLabel: 'My Profile',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          drawerLabel: 'Settings',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Help"
        component={HelpScreen}
        options={{
          drawerLabel: 'Help & Support',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="help-circle-outline" size={size} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
};

export default ProfileDrawerNavigator;
