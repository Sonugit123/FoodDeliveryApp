# 🍔 FoodApp — React Navigation v7 Architecture Demo

A production-quality Food Delivery App UI built with **Expo SDK 55**, **React Navigation v7**, and **TypeScript**. This project is a navigation architecture exercise demonstrating senior-level mastery of every major React Navigation pattern.

---

## Overview

The app is **not** about visual complexity — it is about demonstrating clean, scalable, type-safe navigation architecture in a real-world scenario. Every navigation method is implemented and commented in the source code.

---

## Navigation Architecture Diagram

```
NavigationContainer (linking: foodapp://)
│
└── RootStack (createStackNavigator)          ← Conditional auth routing
    │
    ├── Auth Stack (createStackNavigator)     ← unauthenticated
    │   ├── Onboarding                        ← fade transition
    │   └── Login                             ← fade transition
    │
    └── MainApp (createBottomTabNavigator)    ← authenticated
        │
        ├── HomeTab (createStackNavigator)    ← nested stack inside tab
        │   ├── Home                          ← restaurant feed
        │   ├── RestaurantDetail              ← slide-from-right transition
        │   └── Cart                          ← modal slide-up transition
        │         ↑ tab bar HIDDEN on these two screens
        │
        ├── SearchTab                         ← cross-tab navigate demo
        ├── OrdersTab                         ← cart badge count
        │
        └── ProfileTab (createDrawerNavigator) ← nested drawer inside tab
            ├── MyOrders (default)
            ├── Settings
            └── Help
                + Custom drawer: avatar, email, Logout → navigation.reset()
```

---

## Features Demonstrated

| Feature | Where |
|---|---|
| **Stack Navigation** | `AuthNavigator`, `RestaurantStackNavigator` |
| **Bottom Tab Navigation** | `MainTabNavigator` |
| **Drawer Navigation** | `ProfileDrawerNavigator` |
| **Nested Navigators** | Stack inside Tab, Drawer inside Tab |
| **Authentication Flow** | `RootNavigator` + `AuthContext` |
| **Auth Persistence** | `AsyncStorage` via `AuthContext` |
| **Deep Linking** | `linking.ts` — `foodapp://restaurant/:id` |
| **Navigation Params** | `RestaurantDetailScreen` receives `restaurantId`, `restaurantName`, `price` |
| **Custom Headers** | `<Header />` component used in Detail & Cart screens |
| **Hide Tab Bar** | `getFocusedRouteNameFromRoute()` in `MainTabNavigator` |
| **Screen Transitions** | Slide-right (Detail), Modal (Cart), Fade (Auth) |
| **`navigation.navigate()`** | `HomeScreen`, `OnboardingScreen`, `SearchScreen` |
| **`navigation.goBack()`** | `RestaurantDetailScreen`, `CartScreen` |
| **`navigation.replace()`** | `LoginScreen` (after successful login) |
| **`navigation.reset()`** | `CustomDrawerContent` (after logout) |
| **`navigation.openDrawer()`** | `MyOrdersScreen`, `SettingsScreen`, `HelpScreen` |
| **Cross-tab navigation** | `SearchScreen` → `HomeTab/RestaurantDetail` |
| **Cart badge count** | `CartContext.badgeCount` → `tabBarBadge` |
| **TypeScript types** | All param lists in `src/types/navigation.ts` |

---

## Programmatic Navigation — Quick Reference

```typescript
// 1. navigate() — push a screen onto the stack
navigation.navigate('RestaurantDetail', {
  restaurantId: '1',
  restaurantName: 'Burger King',
  price: 299,
});

// 2. goBack() — pop current screen, return to previous
navigation.goBack();

// 3. replace() — swap current screen (no back history)
// Used after login so the user cannot press back into Login
rootNavigation.replace('MainApp');

// 4. reset() — wipe navigation history entirely
// Used after logout so the user cannot press back into the app
rootNavigation.reset({ index: 0, routes: [{ name: 'Auth' }] });

// 5. Cross-tab navigation from SearchTab → HomeTab stack
navigation.navigate('HomeTab', {
  screen: 'RestaurantDetail',
  params: { restaurantId: '2', restaurantName: 'Pizza Hut', price: 499 },
});

// 6. Open Drawer programmatically
navigation.openDrawer();
```

---

## Deep Linking

**URL Scheme:** `foodapp://`

| URL | Opens |
|---|---|
| `foodapp://restaurant/1` | Burger King detail screen |
| `foodapp://restaurant/2` | Pizza Hut detail screen |
| `foodapp://search` | Search tab |
| `foodapp://orders` | Orders tab |
| `foodapp://login` | Login screen |

**Test on iOS Simulator:**
```bash
xcrun simctl openurl booted "foodapp://restaurant/1"
```

**Test on Android Emulator:**
```bash
adb shell am start -W -a android.intent.action.VIEW -d "foodapp://restaurant/1"
```

---

## How to Run

```bash
# Install dependencies
npm install

# Start Expo dev server
npx expo start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

---

## Dependencies Installed

| Package | Purpose |
|---|---|
| `@react-navigation/native` | Core navigation library |
| `@react-navigation/stack` | Stack Navigator + transition presets |
| `@react-navigation/bottom-tabs` | Bottom Tab Navigator |
| `@react-navigation/drawer` | Drawer Navigator |
| `@react-native-async-storage/async-storage` | Auth token persistence |
| `react-native-gesture-handler` | Required for Drawer & Stack gestures |
| `react-native-screens` | Native screen optimization |
| `react-native-safe-area-context` | Safe area insets |
| `@expo/vector-icons` | Ionicons for tab bar & UI icons |

---

## Project Structure

```
src/
├── navigation/
│   ├── RootNavigator.tsx          ← Conditional Auth/App routing
│   ├── AuthNavigator.tsx          ← Onboarding + Login stack
│   ├── MainTabNavigator.tsx       ← Bottom tabs + badge + tab hiding
│   ├── RestaurantStackNavigator.tsx ← Home stack + custom transitions
│   ├── ProfileDrawerNavigator.tsx ← Drawer nested inside Profile tab
│   └── linking.ts                 ← Deep link config (foodapp://)
│
├── screens/
│   ├── onboarding/OnboardingScreen.tsx
│   ├── auth/LoginScreen.tsx
│   ├── home/HomeScreen.tsx
│   ├── restaurant/RestaurantDetailScreen.tsx
│   ├── cart/CartScreen.tsx
│   ├── search/SearchScreen.tsx
│   ├── orders/OrdersScreen.tsx
│   ├── profile/
│   │   ├── MyOrdersScreen.tsx
│   │   ├── SettingsScreen.tsx
│   │   └── HelpScreen.tsx
│   └── drawer/CustomDrawerContent.tsx
│
├── components/
│   ├── Button.tsx                 ← Primary / Secondary / Outline variants
│   ├── Header.tsx                 ← Custom header with back button
│   └── RestaurantCard.tsx         ← Feed card with rating, tags, price
│
├── context/
│   ├── AuthContext.tsx            ← Login / Logout / AsyncStorage
│   └── CartContext.tsx            ← Cart items / badge count
│
├── constants/
│   ├── theme.ts                   ← Colors, spacing, shadows, typography
│   └── mockData.ts                ← Restaurants, menus, orders
│
└── types/
    └── navigation.ts              ← All param list types (no `any`)
```
