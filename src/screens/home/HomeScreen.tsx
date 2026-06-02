import React from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { RestaurantStackParamList } from '../../types/navigation';
import { RestaurantCard } from '../../components/RestaurantCard';
import { RESTAURANTS, Restaurant } from '../../constants/mockData';
import { COLORS, SPACING, SIZES } from '../../constants/theme';

export const HomeScreen = () => {
  // Use typed navigation hook for RestaurantStackParamList
  const navigation = useNavigation<NavigationProp<RestaurantStackParamList, 'Home'>>();

  const handleRestaurantPress = (restaurant: Restaurant) => {
    /*
      1. PROGRAMMATIC NAVIGATION DEMO: navigation.navigate() with parameters
      We navigate to the RestaurantDetail screen and pass:
      - restaurantId (string)
      - restaurantName (string)
      - price (number)
      These are strongly typed and checked by TS.
    */
    navigation.navigate('RestaurantDetail', {
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      price: restaurant.price,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Home Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Delivering to</Text>
          <Text style={styles.locationText}>📍 Prime Developer Home, IN</Text>
        </View>
        <Text style={styles.avatar}>🍔</Text>
      </View>

      <View style={styles.titleContainer}>
        <Text style={styles.sectionTitle}>Popular Restaurants</Text>
        <Text style={styles.sectionSubtitle}>Handpicked food spots near you</Text>
      </View>

      <FlatList
        data={RESTAURANTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <RestaurantCard
            restaurant={item}
            onPress={() => handleRestaurantPress(item)}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.cardBackground,
  },
  welcomeText: {
    fontSize: SIZES.caption,
    color: COLORS.textLight,
    fontWeight: '500',
  },
  locationText: {
    fontSize: SIZES.body2,
    fontWeight: 'bold',
    color: COLORS.secondary,
    marginTop: 2,
  },
  avatar: {
    fontSize: 28,
  },
  titleContainer: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  sectionTitle: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.secondary,
  },
  sectionSubtitle: {
    fontSize: SIZES.caption,
    color: COLORS.textLight,
    marginTop: 2,
  },
  listContent: {
    paddingBottom: SPACING.lg,
  },
});
export default HomeScreen;
