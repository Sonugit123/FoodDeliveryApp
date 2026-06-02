export const COLORS = {
  primary: '#FF5E3A', // Vibrant food-accent coral/orange
  primaryLight: '#FFF2EE',
  secondary: '#2D3142', // Sleek dark slate
  background: '#F8F9FA', // Clean cool gray
  cardBackground: '#FFFFFF',
  text: '#1C1C1E', // Dark neutral
  textLight: '#8E8E93', // Muted gray
  border: '#EFEFEF',
  success: '#34C759', // Green
  warning: '#FF9500', // Orange
  danger: '#FF3B30', // Red
  white: '#FFFFFF',
  shadowColor: '#171717',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const SIZES = {
  h1: 26,
  h2: 20,
  h3: 18,
  body1: 16,
  body2: 14,
  caption: 12,
};

export const SHADOWS = {
  light: {
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  medium: {
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  heavy: {
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
};
