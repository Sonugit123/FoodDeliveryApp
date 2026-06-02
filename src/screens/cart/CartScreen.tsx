import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { RestaurantStackParamList, MainTabParamList } from '../../types/navigation';
import { useCart } from '../../context/CartContext';
import { Button } from '../../components/Button';
import { Header } from '../../components/Header';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, SIZES, SHADOWS } from '../../constants/theme';

export const CartScreen = () => {
  // Navigation for local stack (going back)
  const stackNavigation = useNavigation<NavigationProp<RestaurantStackParamList>>();
  // Navigation for outer bottom tab navigator (navigating to OrdersTab)
  const tabNavigation = useNavigation<NavigationProp<MainTabParamList>>();

  const { cartItems, badgeCount, addToCart, removeFromCart, clearCart } = useCart();

  // Compute total price of items
  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    Alert.alert(
      'Order Confirmed!',
      `Your order has been placed successfully. Total: ₹${totalPrice}`,
      [
        {
          text: 'View Orders',
          onPress: () => {
            clearCart();
            /*
              1. PROGRAMMATIC NAVIGATION DEMO: navigation.navigate() across parent navigator
              We are inside the RestaurantStack, but we want to jump to the OrdersTab of the MainTabNavigator.
              By calling navigate on the tabNavigation reference, we can jump tabs directly.
            */
            tabNavigation.navigate('OrdersTab');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header
        title="Your Cart"
        showBackButton={true}
        backLabel="Restaurant"
        onBackPress={() => {
          /*
            2. PROGRAMMATIC NAVIGATION DEMO: navigation.goBack()
            Return to the RestaurantDetail screen.
          */
          stackNavigation.goBack();
        }}
      />

      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>Add items from a restaurant to place an order</Text>
          <Button
            title="Browse Restaurants"
            onPress={() => {
              /*
                2. PROGRAMMATIC NAVIGATION DEMO: navigation.goBack() / pop to root
                Navigates back to the restaurant feed.
              */
              stackNavigation.goBack();
            }}
            style={styles.browseButton}
          />
        </View>
      ) : (
        <View style={styles.content}>
          <FlatList
            data={cartItems}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.cartItem}>
                <View style={styles.itemDetails}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemPrice}>₹{item.price} each</Text>
                </View>
                <View style={styles.quantityContainer}>
                  <TouchableOpacity
                    onPress={() => removeFromCart(item.id)}
                    style={styles.quantityBtn}
                  >
                    <Ionicons name="remove" size={16} color={COLORS.secondary} />
                  </TouchableOpacity>
                  <Text style={styles.quantityText}>{item.quantity}</Text>
                  <TouchableOpacity
                    onPress={() => addToCart({ id: item.id, name: item.name, price: item.price })}
                    style={styles.quantityBtn}
                  >
                    <Ionicons name="add" size={16} color={COLORS.secondary} />
                  </TouchableOpacity>
                </View>
              </View>
            )}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />

          {/* Pricing Summary */}
          <View style={styles.summaryContainer}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>₹{totalPrice}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery Fee</Text>
              <Text style={styles.summaryValue}>₹49</Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total Bill</Text>
              <Text style={styles.totalValue}>₹{totalPrice + 49}</Text>
            </View>

            <View style={styles.buttonGroup}>
              <Button
                title="Continue Shopping"
                variant="outline"
                onPress={() => {
                  /*
                    2. PROGRAMMATIC NAVIGATION DEMO: navigation.goBack()
                  */
                  stackNavigation.goBack();
                }}
                style={styles.halfBtn}
              />
              <Button
                title="Checkout"
                onPress={handleCheckout}
                style={styles.halfBtn}
              />
            </View>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  emptyIcon: {
    fontSize: 72,
    marginBottom: SPACING.md,
  },
  emptyTitle: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.secondary,
  },
  emptySubtitle: {
    fontSize: SIZES.body2,
    color: COLORS.textLight,
    marginTop: SPACING.xs,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  browseButton: {
    width: '80%',
  },
  content: {
    flex: 1,
  },
  listContent: {
    padding: SPACING.md,
  },
  cartItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.sm,
    ...SHADOWS.light,
  },
  itemDetails: {
    flex: 1,
    marginRight: SPACING.md,
  },
  itemName: {
    fontSize: SIZES.body1,
    fontWeight: 'bold',
    color: COLORS.secondary,
  },
  itemPrice: {
    fontSize: SIZES.caption,
    color: COLORS.textLight,
    marginTop: 4,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    backgroundColor: COLORS.background,
  },
  quantityBtn: {
    padding: 8,
  },
  quantityText: {
    fontSize: SIZES.body2,
    fontWeight: 'bold',
    color: COLORS.secondary,
    paddingHorizontal: SPACING.xs,
  },
  summaryContainer: {
    backgroundColor: COLORS.cardBackground,
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    ...SHADOWS.heavy,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: SPACING.xs,
  },
  summaryLabel: {
    fontSize: SIZES.body2,
    color: COLORS.textLight,
  },
  summaryValue: {
    fontSize: SIZES.body2,
    color: COLORS.secondary,
    fontWeight: '500',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.sm,
    marginTop: SPACING.sm,
  },
  totalLabel: {
    fontSize: SIZES.body1,
    fontWeight: 'bold',
    color: COLORS.secondary,
  },
  totalValue: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.md,
  },
  halfBtn: {
    width: '48%',
    marginVertical: 0,
  },
});
export default CartScreen;
