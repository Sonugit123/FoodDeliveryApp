import { Ionicons } from '@expo/vector-icons';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Header } from '../../components/Header';
import { COLORS, SHADOWS, SIZES, SPACING } from '../../constants/theme';
import { DrawerParamList } from '../../types/navigation';

type DrawerProp = DrawerNavigationProp<DrawerParamList, 'MyOrders'>;

export const MyOrdersScreen = () => {
  const navigation = useNavigation<DrawerProp>();

  return (
    <SafeAreaView style={styles.container}>
      <Header
        title="Profile Overview"
        rightComponent={
          <TouchableOpacity
            onPress={() => {
              /*
                1. PROGRAMMATIC NAVIGATION DEMO: navigation.openDrawer()
                Opens the nested side drawer menu programmatically.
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
        {/* User Card */}
        <View style={styles.userCard}>
          <Text style={styles.avatar}>🧑‍💻</Text>
          <Text style={styles.name}>Prime Developer</Text>
          <Text style={styles.email}>primadeveloper@example.com</Text>
        </View>

        {/* Stats Row */}
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>12</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>₹4.8k</Text>
            <Text style={styles.statLabel}>Spent</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>4.9★</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
        </View>

        <Text style={styles.infoTitle}>Account Status</Text>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Member Since</Text>
            <Text style={styles.infoVal}>January 2026</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Primary Address</Text>
            <Text style={styles.infoVal}>Prime Developer Home, IN</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Payment Mode</Text>
            <Text style={styles.infoVal}>Visa Card (•••• 9876)</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

// Simple inline TouchableOpacity import because it's clean
import { TouchableOpacity } from 'react-native';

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
  userCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: SPACING.lg,
    alignItems: 'center',
    ...SHADOWS.light,
    marginBottom: SPACING.md,
  },
  avatar: {
    fontSize: 64,
    marginBottom: SPACING.sm,
  },
  name: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.secondary,
  },
  email: {
    fontSize: SIZES.body2,
    color: COLORS.textLight,
    marginTop: 2,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
  },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: SPACING.md,
    alignItems: 'center',
    marginHorizontal: SPACING.xs,
    ...SHADOWS.light,
  },
  statVal: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  statLabel: {
    fontSize: SIZES.caption,
    color: COLORS.textLight,
    marginTop: 2,
  },
  infoTitle: {
    fontSize: SIZES.body1,
    fontWeight: 'bold',
    color: COLORS.secondary,
    marginBottom: SPACING.sm,
    paddingHorizontal: SPACING.xs,
  },
  infoCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: SPACING.md,
    ...SHADOWS.light,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  infoLabel: {
    fontSize: SIZES.body2,
    color: COLORS.textLight,
  },
  infoVal: {
    fontSize: SIZES.body2,
    color: COLORS.secondary,
    fontWeight: '500',
  },
});
export default MyOrdersScreen;
