import { NavigatorScreenParams } from '@react-navigation/native';

/**
 * Root Stack Param List
 */
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  MainApp: NavigatorScreenParams<MainTabParamList>;
};

/**
 * Auth Stack Param List
 */
export type AuthStackParamList = {
  Onboarding: undefined;
  Login: undefined;
};

/**
 * Main Bottom Tab Param List
 */
export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<RestaurantStackParamList>;
  SearchTab: undefined;
  OrdersTab: undefined;
  ProfileTab: NavigatorScreenParams<DrawerParamList>;
};

/**
 * Nested Restaurant Stack Param List inside Home Tab
 */
export type RestaurantStackParamList = {
  Home: undefined;
  RestaurantDetail: {
    restaurantId: string;
    restaurantName: string;
    price: number;
  };
  Cart: undefined;
};

/**
 * Nested Drawer Param List inside Profile Tab
 */
export type DrawerParamList = {
  MyOrders: undefined;
  Settings: undefined;
  Help: undefined;
};
