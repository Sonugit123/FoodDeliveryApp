import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Switch, TouchableOpacity } from 'react-native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { DrawerParamList } from '../../types/navigation';
import { Header } from '../../components/Header';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, SIZES, SHADOWS } from '../../constants/theme';

type DrawerProp = DrawerNavigationProp<DrawerParamList, 'Settings'>;

export const SettingsScreen = () => {
  const navigation = useNavigation<DrawerProp>();
  const [notifications, setNotifications] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);
  const [locationShare, setLocationShare] = React.useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <Header
        title="Settings"
        rightComponent={
          <TouchableOpacity
            onPress={() => {
              /*
                1. PROGRAMMATIC NAVIGATION DEMO: navigation.openDrawer()
              */
              navigation.openDrawer();
            }}
            activeOpacity={0.7}
            style={styles.menuButton}
          >
            <Ionicons name="menu" size={24} color={COLORS.primary} />
          </TouchableOpacity>
        }
      />

      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Preferences</Text>
          
          <View style={styles.settingRow}>
            <View>
              <Text style={styles.settingLabel}>Push Notifications</Text>
              <Text style={styles.settingDesc}>Alert me on active order tracking states</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: COLORS.border, true: COLORS.primary }}
              thumbColor={COLORS.white}
            />
          </View>

          <View style={styles.settingRow}>
            <View>
              <Text style={styles.settingLabel}>Dark Appearance</Text>
              <Text style={styles.settingDesc}>Use low-light slate themes dynamically</Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: COLORS.border, true: COLORS.primary }}
              thumbColor={COLORS.white}
            />
          </View>

          <View style={styles.settingRow}>
            <View>
              <Text style={styles.settingLabel}>Location Access</Text>
              <Text style={styles.settingDesc}>Share precise location for exact delivery</Text>
            </View>
            <Switch
              value={locationShare}
              onValueChange={setLocationShare}
              trackColor={{ false: COLORS.border, true: COLORS.primary }}
              thumbColor={COLORS.white}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security & Legal</Text>
          <TouchableOpacity style={styles.optionRow}>
            <Text style={styles.optionLabel}>Terms of Service</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.optionRow}>
            <Text style={styles.optionLabel}>Privacy Policy</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  menuButton: {
    padding: SPACING.xs,
  },
  content: {
    padding: SPACING.md,
  },
  section: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: SPACING.md,
    ...SHADOWS.light,
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: SIZES.body1,
    fontWeight: 'bold',
    color: COLORS.secondary,
    marginBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: SPACING.xs,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  settingLabel: {
    fontSize: SIZES.body2,
    fontWeight: 'bold',
    color: COLORS.secondary,
  },
  settingDesc: {
    fontSize: SIZES.caption,
    color: COLORS.textLight,
    marginTop: 2,
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  optionLabel: {
    fontSize: SIZES.body2,
    color: COLORS.secondary,
    fontWeight: '500',
  },
});
export default SettingsScreen;
