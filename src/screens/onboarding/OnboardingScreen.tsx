import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { AuthStackParamList } from '../../types/navigation';
import { Button } from '../../components/Button';
import { COLORS, SPACING, SIZES } from '../../constants/theme';

export const OnboardingScreen = () => {
  // Use typed navigation hook for safety
  const navigation = useNavigation<NavigationProp<AuthStackParamList, 'Onboarding'>>();

  const handleGetStarted = () => {
    /* 
      1. PROGRAMMATIC NAVIGATION DEMO: navigation.navigate()
      This moves the user from the Onboarding screen to the Login screen in the Auth Stack.
      It adds the Login screen onto the history stack, enabling back transitions.
    */
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.logo}>🍔 FoodApp</Text>
        <Text style={styles.title}>All Your Favorites{'\n'}Delivered Hot & Fast</Text>
        <Text style={styles.subtitle}>
          Browse top local restaurants, build your perfect cart, and track your orders in real-time.
        </Text>
      </View>

      <View style={styles.footer}>
        <Button title="Get Started" onPress={handleGetStarted} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
  },
  logo: {
    fontSize: 54,
    marginBottom: SPACING.lg,
  },
  title: {
    fontSize: SIZES.h1,
    fontWeight: 'bold',
    color: COLORS.secondary,
    textAlign: 'center',
    lineHeight: 36,
    marginBottom: SPACING.md,
  },
  subtitle: {
    fontSize: SIZES.body1,
    color: COLORS.textLight,
    textAlign: 'center',
    lineHeight: 22,
  },
  footer: {
    padding: SPACING.xl,
  },
});
export default OnboardingScreen;
