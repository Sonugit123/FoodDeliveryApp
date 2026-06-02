import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TextInput, FlatList } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { MainTabParamList } from '../../types/navigation';
import { RestaurantCard } from '../../components/RestaurantCard';
import { RESTAURANTS, Restaurant } from '../../constants/mockData';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, SIZES, SHADOWS } from '../../constants/theme';

export const SearchScreen = () => {
  // Navigation typed for MainTabParamList to allow jumping tabs
  const navigation = useNavigation<NavigationProp<MainTabParamList>>();
  const [searchQuery, setSearchQuery] = useState('');

  // Filter restaurants based on query (name or tags)
  const filteredRestaurants = RESTAURANTS.filter(
    (restaurant) =>
      restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      restaurant.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleRestaurantPress = (restaurant: Restaurant) => {
    /*
      1. PROGRAMMATIC NESTED NAVIGATION DEMO: Cross-tab navigation
      We are on the SearchTab, but we want to open the RestaurantDetail screen which lives
      deep inside the HomeTab (which runs the RestaurantStackNavigator).
      React Navigation allows us to navigate by referencing:
      - The target parent route: 'HomeTab'
      - The nested child route: 'RestaurantDetail'
      - The params needed by the child route: { restaurantId, restaurantName, price }
    */
    navigation.navigate('HomeTab', {
      screen: 'RestaurantDetail',
      params: {
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        price: restaurant.price,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Search Input Area */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={COLORS.textLight} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search burgers, pizza, sushi..."
          placeholderTextColor={COLORS.textLight}
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCorrect={false}
          clearButtonMode="while-editing"
        />
      </View>

      <View style={styles.resultsHeader}>
        <Text style={styles.resultsTitle}>
          {searchQuery ? `Results for "${searchQuery}"` : 'Recommended for You'}
        </Text>
      </View>

      {filteredRestaurants.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🔍</Text>
          <Text style={styles.emptyText}>No restaurants found</Text>
          <Text style={styles.emptySubtext}>Try searching for something else</Text>
        </View>
      ) : (
        <FlatList
          data={filteredRestaurants}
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
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    marginHorizontal: SPACING.md,
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.md,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.light,
  },
  searchIcon: {
    marginRight: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: SIZES.body1,
    color: COLORS.text,
  },
  resultsHeader: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xs,
  },
  resultsTitle: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    color: COLORS.secondary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: SPACING.sm,
  },
  emptyText: {
    fontSize: SIZES.body1,
    fontWeight: 'bold',
    color: COLORS.secondary,
  },
  emptySubtext: {
    fontSize: SIZES.caption,
    color: COLORS.textLight,
    marginTop: 4,
  },
  listContent: {
    paddingBottom: SPACING.lg,
  },
});
export default SearchScreen;
