import { Ionicons } from '@expo/vector-icons';
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, SIZES, SPACING } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';
import { RootStackParamList } from '../../types/navigation';

export const CustomDrawerContent = (props: DrawerContentComponentProps) => {
  const { logout } = useAuth();

  // Access the parent RootNavigator's navigation prop to perform reset transitions
  const rootNavigation = useNavigation<NavigationProp<RootStackParamList>>();

  const handleLogout = async () => {
    try {
      await logout();

      /*
        4. PROGRAMMATIC NAVIGATION DEMO: navigation.reset()
        Upon logging out, it is important to completely wipe out the navigation history state
        associated with the MainApp, preventing users from backing into secure areas.
        We RESET the root stack navigator state to contain only the 'Auth' stack route at index 0.
      */

      // rootNavigation.reset({
      //   index: 0,
      //   routes: [{ name: 'Auth' }],
      // });

    } catch (e) {
      console.error('Logout navigation failed:', e);
    }
  };

  return (
    <View style={styles.container}>
      <DrawerContentScrollView {...props} contentContainerStyle={styles.scrollContent}>
        {/* Sleek Drawer Header with Profile Details */}
        <View style={styles.profileHeader}>
          <Text style={styles.avatar}>🧑‍💻</Text>
          <View style={styles.profileDetails}>
            <Text style={styles.name}>Prime Developer</Text>
            <Text style={styles.email}>primadeveloper@example.com</Text>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Standard Drawer Menu Links rendered dynamically */}
        <View style={styles.menuItemsContainer}>
          <DrawerItemList {...props} />
        </View>
      </DrawerContentScrollView>

      {/* Persistent Logout Button at the Bottom */}
      <TouchableOpacity
        onPress={handleLogout}
        activeOpacity={0.8}
        style={styles.logoutButton}
      >
        <Ionicons name="log-out-outline" size={22} color={COLORS.danger} />
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cardBackground,
  },
  scrollContent: {
    paddingTop: SPACING.md,
  },
  profileHeader: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    fontSize: 48,
  },
  profileDetails: {
    marginLeft: SPACING.md,
    flex: 1,
  },
  name: {
    fontSize: SIZES.body1,
    fontWeight: 'bold',
    color: COLORS.secondary,
  },
  email: {
    fontSize: SIZES.caption,
    color: COLORS.textLight,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
  },
  menuItemsContainer: {
    flex: 1,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginBottom: SPACING.sm,
  },
  logoutText: {
    fontSize: SIZES.body1,
    color: COLORS.danger,
    fontWeight: 'bold',
    marginLeft: SPACING.md,
  },
});
export default CustomDrawerContent;
