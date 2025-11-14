import { useAuth } from "@/hooks/auth-context";
import { useCart } from "@/hooks/cart-context";
import { useTheme } from "@/hooks/theme-context";
import { Tabs } from "expo-router";
import { Home, LayoutDashboard, Package, Search, ShoppingBag, User } from "lucide-react-native";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function TabLayout() {
  const { colors } = useTheme();
  const { itemCount } = useCart();
  const { userType } = useAuth();

  return (
    <SafeAreaProvider>
      <Tabs
        initialRouteName={userType === 'admin' ? 'admin' : 'index'}
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarStyle: {
            backgroundColor: colors.surface,
            borderTopColor: colors.border,
            height: 60,
            paddingBottom: 8,
            paddingTop: 8,
          },
          headerShown: false,
        }}
      >
        {/* Admin Tabs */}
        <Tabs.Screen
          name="admin"
          options={{
            title: "Admin",
            tabBarIcon: ({ color }) => <LayoutDashboard size={24} color={color} />,
            href: userType === 'admin' ? undefined : null,
          }}
        />
        <Tabs.Screen
          name="admin-products"
          options={{
            title: "Products",
            tabBarIcon: ({ color }) => <ShoppingBag size={24} color={color} />,
            href: userType === 'admin' ? undefined : null,
          }}
        />
        <Tabs.Screen
          name="admin-orders"
          options={{
            title: "Orders",
            tabBarIcon: ({ color }) => <Package size={24} color={color} />,
            href: userType === 'admin' ? undefined : null,
          }}
        />
        <Tabs.Screen
          name="admin-profile"
          options={{
            title: "Profile",
            tabBarIcon: ({ color }) => <User size={24} color={color} />,
            href: userType === 'admin' ? undefined : null,
          }}
        />

        {/* Customer Tabs */}
        <Tabs.Screen
          name="index"
          options={{
            title: "Shop",
            tabBarIcon: ({ color }) => <Home size={24} color={color} />,
            href: userType === 'customer' ? undefined : null,
          }}
        />
        <Tabs.Screen
          name="explore"
          options={{
            title: "Explore",
            tabBarIcon: ({ color }) => <Search size={24} color={color} />,
            href: userType === 'customer' ? undefined : null,
          }}
        />
        <Tabs.Screen
          name="bag"
          options={{
            title: "Bag",
            tabBarIcon: ({ color }) => (
              <View>
                <ShoppingBag size={24} color={color} />
                {itemCount > 0 && (
                  <View style={[styles.badge, { backgroundColor: colors.error }]}>
                    <Text style={styles.badgeText}>{itemCount}</Text>
                  </View>
                )}
              </View>
            ),
            href: userType === 'customer' ? undefined : null,
          }}
        />
        <Tabs.Screen
          name="customer-products"
          options={{
            title: "Products",
            tabBarIcon: ({ color }) => <ShoppingBag size={24} color={color} />,
            href: userType === 'customer' ? undefined : null,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarIcon: ({ color }) => <User size={24} color={color} />,
            href: userType === 'customer' ? undefined : null,
          }}
        />
        </Tabs>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    right: -6,
    top: -3,
    backgroundColor: 'red',
    borderRadius: 6,
    width: 12,
    height: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
});
