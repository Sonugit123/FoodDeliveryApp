import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, SIZES, SHADOWS } from '../constants/theme';

interface HeaderProps {
  title: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  backLabel?: string;
  rightComponent?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  backgroundColor?: string;
}

export const Header = ({
  title,
  showBackButton = false,
  onBackPress,
  backLabel = 'Back',
  rightComponent,
  style,
  titleStyle,
  backgroundColor = COLORS.cardBackground,
}: HeaderProps) => {
  return (
    <View style={[styles.outerContainer, { backgroundColor }, style]}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          {/* Left Portion (Back Button) */}
          <View style={styles.leftContainer}>
            {showBackButton && (
              <TouchableOpacity
                onPress={onBackPress}
                activeOpacity={0.7}
                style={styles.backButton}
              >
                <Ionicons name="chevron-back" size={24} color={COLORS.primary} />
                <Text style={styles.backLabel}>{backLabel}</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Title Portion */}
          <View style={styles.titleContainer}>
            <Text numberOfLines={1} style={[styles.title, titleStyle]}>
              {title}
            </Text>
          </View>

          {/* Right Portion */}
          <View style={styles.rightContainer}>
            {rightComponent}
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    ...SHADOWS.light,
  },
  safeArea: {
    // Avoid double top margin inside SafeAreaViews
  },
  container: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
  },
  leftContainer: {
    flex: 1,
    alignItems: 'flex-start',
  },
  titleContainer: {
    flex: 2,
    alignItems: 'center',
  },
  rightContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  title: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.secondary,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backLabel: {
    fontSize: SIZES.body1,
    color: COLORS.primary,
    fontWeight: '500',
    marginLeft: -2, // pull text closer to the chevron icon
  },
});
export default Header;
