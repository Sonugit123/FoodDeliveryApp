import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, Alert } from 'react-native';
import { useRoute, useNavigation, RouteProp, NavigationProp } from '@react-navigation/native';
import { RestaurantStackParamList } from '../../types/navigation';
import { RESTAURANTS } from '../../constants/mockData';
import { useCart } from '../../context/CartContext';
import { Button } from '../../components/Button';
import { Header } from '../../components/Header';
import { COLORS, SPACING, SIZES, SHADOWS } from '../../constants/theme';

type DetailScreenRouteProp = RouteProp<RestaurantStackParamList, 'RestaurantDetail'>;

export const RestaurantDetailScreen = () => {
  const route = useRoute<DetailScreenRouteProp>();
  const navigation = useNavigation<NavigationProp<RestaurantStackParamList>>();
  const { addToCart } = useCart();

  // Extract navigation parameters passed from HomeScreen
  const { restaurantId, restaurantName, price } = route.params;

  // Find the detailed restaurant object from mock data
  const restaurant = RESTAURANTS.find((r) => r.id === restaurantId);

  const handleAddSpecialToCart = () => {
    addToCart({
      id: restaurantId,
      name: `${restaurantName} Special Combo`,
      price: price,
    });
    Alert.alert('Added to Cart', `${restaurantName} Special Combo has been added to your cart.`);
  };

  const handleAddMenuItemToCart = (itemId: string, itemName: string, itemPrice: number) => {
    addToCart({
      id: itemId,
      name: itemName,
      price: itemPrice,
    });
    Alert.alert('Added to Cart', `${itemName} has been added.`);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Custom Stack Header */}
      <Header
        title="Restaurant Details"
        showBackButton={true}
        backLabel="Feed"
        onBackPress={() => {
          /*
            2. PROGRAMMATIC NAVIGATION DEMO: navigation.goBack()
            Used to pop the current screen off the stack and return to the previous screen (Home).
          */
          navigation.goBack();
        }}
      />

      <FlatList
        data={restaurant?.menu || []}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={() => (
          <View style={styles.headerContent}>
            <Text style={styles.emoji}>{restaurant?.image || '🍔'}</Text>
            <Text style={styles.name}>{restaurantName}</Text>
            <Text style={styles.infoText}>Restaurant ID: {restaurantId}</Text>
            <Text style={styles.infoText}>Average Cost: ₹{price} for two</Text>
            <Text style={styles.description}>{restaurant?.description}</Text>

            <Button
              title={`Add Specialty Combo (₹${price})`}
              onPress={handleAddSpecialToCart}
              style={styles.specialButton}
            />

            <Text style={styles.menuTitle}>Menu Items</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.menuItem}>
            <View style={styles.menuItemDetails}>
              <Text style={styles.menuItemName}>{item.name}</Text>
              <Text style={styles.menuItemDesc}>{item.description}</Text>
              <Text style={styles.menuItemPrice}>₹{item.price}</Text>
            </View>
            <Button
              title="Add"
              variant="outline"
              onPress={() => handleAddMenuItemToCart(item.id, item.name, item.price)}
              style={styles.addButton}
              textStyle={styles.addButtonText}
            />
          </View>
        )}
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* Floating Cart Button */}
      <View style={styles.footer}>
        <Button
          title="Go To Cart"
          variant="secondary"
          onPress={() => {
            /*
              1. PROGRAMMATIC NAVIGATION DEMO: navigation.navigate()
              Navigates from the RestaurantDetail screen to the Cart screen.
            */
            navigation.navigate('Cart');
          }}
          style={styles.cartButton}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContainer: {
    paddingBottom: 100, // Make room for floating cart button
  },
  headerContent: {
    backgroundColor: COLORS.cardBackground,
    padding: SPACING.lg,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    ...SHADOWS.light,
  },
  emoji: {
    fontSize: 64,
    marginBottom: SPACING.sm,
  },
  name: {
    fontSize: SIZES.h1,
    fontWeight: 'bold',
    color: COLORS.secondary,
    textAlign: 'center',
  },
  infoText: {
    fontSize: SIZES.body2,
    color: COLORS.textLight,
    marginTop: SPACING.xs,
  },
  description: {
    fontSize: SIZES.body2,
    color: COLORS.text,
    textAlign: 'center',
    marginTop: SPACING.md,
    lineHeight: 20,
    paddingHorizontal: SPACING.md,
  },
  specialButton: {
    marginTop: SPACING.lg,
    width: '100%',
  },
  menuTitle: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.secondary,
    alignSelf: 'flex-start',
    marginTop: SPACING.xl,
    paddingHorizontal: SPACING.md,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.xs,
    padding: SPACING.md,
    borderRadius: 12,
    ...SHADOWS.light,
  },
  menuItemDetails: {
    flex: 1,
    marginRight: SPACING.md,
  },
  menuItemName: {
    fontSize: SIZES.body1,
    fontWeight: 'bold',
    color: COLORS.secondary,
  },
  menuItemDesc: {
    fontSize: SIZES.caption,
    color: COLORS.textLight,
    marginVertical: 4,
  },
  menuItemPrice: {
    fontSize: SIZES.body2,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  addButton: {
    height: 36,
    borderRadius: 18,
    paddingHorizontal: SPACING.md,
    marginVertical: 0,
  },
  addButtonText: {
    fontSize: SIZES.caption,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.cardBackground,
    padding: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    ...SHADOWS.heavy,
  },
  cartButton: {
    marginVertical: 0,
  },
});
export default RestaurantDetailScreen;
