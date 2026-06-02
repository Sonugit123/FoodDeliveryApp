import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Restaurant } from '../constants/mockData';
import { COLORS, SPACING, SIZES, SHADOWS } from '../constants/theme';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onPress: () => void;
}

export const RestaurantCard = ({ restaurant, onPress }: RestaurantCardProps) => {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={styles.container}
    >
      {/* Icon / Image container */}
      <View style={styles.imagePlaceholder}>
        <Text style={styles.emoji}>{restaurant.image}</Text>
      </View>

      {/* Details Container */}
      <View style={styles.detailsContainer}>
        {/* Title and Rating */}
        <View style={styles.headerRow}>
          <Text style={styles.name}>{restaurant.name}</Text>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={14} color={COLORS.warning} />
            <Text style={styles.ratingText}>{restaurant.rating}</Text>
          </View>
        </View>

        {/* Description */}
        <Text numberOfLines={1} style={styles.description}>
          {restaurant.description}
        </Text>

        {/* Tags */}
        <View style={styles.tagsContainer}>
          {restaurant.tags.slice(0, 3).map((tag, idx) => (
            <View key={idx} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>

        {/* Footer info: Delivery Time and Price */}
        <View style={styles.footerRow}>
          <View style={styles.infoCol}>
            <Ionicons name="time-outline" size={14} color={COLORS.textLight} />
            <Text style={styles.infoText}>{restaurant.deliveryTime}</Text>
          </View>
          <View style={styles.infoCol}>
            <Ionicons name="wallet-outline" size={14} color={COLORS.textLight} />
            <Text style={styles.infoText}>₹{restaurant.price} for two</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    marginVertical: SPACING.sm,
    marginHorizontal: SPACING.md,
    flexDirection: 'row',
    padding: SPACING.md,
    ...SHADOWS.light,
  },
  imagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 38,
  },
  detailsContainer: {
    flex: 1,
    marginLeft: SPACING.md,
    justifyContent: 'space-between',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: SIZES.body1,
    fontWeight: 'bold',
    color: COLORS.secondary,
    flex: 1,
    marginRight: SPACING.sm,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9E6',
    paddingHorizontal: SPACING.xs + 2,
    paddingVertical: 2,
    borderRadius: 6,
  },
  ratingText: {
    fontSize: SIZES.caption,
    fontWeight: 'bold',
    color: COLORS.warning,
    marginLeft: 2,
  },
  description: {
    fontSize: SIZES.caption,
    color: COLORS.textLight,
    marginVertical: 4,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: 2,
  },
  tag: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 6,
    marginBottom: 4,
  },
  tagText: {
    fontSize: 10,
    color: COLORS.textLight,
    fontWeight: '600',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  infoCol: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  infoText: {
    fontSize: SIZES.caption,
    color: COLORS.textLight,
    marginLeft: 4,
    fontWeight: '500',
  },
});
export default RestaurantCard;
