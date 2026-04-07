import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View, TouchableOpacity } from 'react-native';

import HomeScreen from './screens/HomeScreen';
import OrderScreen from './screens/OrderScreen';
import CartScreen from './screens/CartScreen';
import { CartProvider, useCart } from './components/CartContext';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Cart icon with badge
function CartTabIcon({ focused }) {
  const { totalItems } = useCart();
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 22 }}>🛒</Text>
      {totalItems > 0 && (
        <View style={{
          position: 'absolute', top: -4, right: -8,
          backgroundColor: '#E53935', borderRadius: 10,
          minWidth: 18, height: 18,
          alignItems: 'center', justifyContent: 'center',
          paddingHorizontal: 4,
        }}>
          <Text style={{ color: '#fff', fontSize: 10, fontWeight: '800' }}>{totalItems}</Text>
        </View>
      )}
    </View>
  );
}

// Bottom Tab Navigator
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#F0EBE4',
          paddingTop: 6,
          paddingBottom: 8,
          height: 60,
        },
        tabBarLabelStyle: { fontSize: 10, fontWeight: '700', marginTop: 2 },
        tabBarActiveTintColor: '#4CAF50',
        tabBarInactiveTintColor: '#AAA',
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Stores',
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 22 }}>{focused ? '🏪' : '🏬'}</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarLabel: 'Basket',
          tabBarIcon: CartTabIcon,
        }}
      />
      <Tab.Screen
        name="OrdersTab"
        component={OrdersPlaceholder}
        options={{
          tabBarLabel: 'Orders',
          tabBarIcon: () => <Text style={{ fontSize: 22 }}>📋</Text>,
        }}
      />
      <Tab.Screen
        name="Account"
        component={AccountPlaceholder}
        options={{
          tabBarLabel: 'Account',
          tabBarIcon: () => <Text style={{ fontSize: 22 }}>👤</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

// Placeholder screens
function OrdersPlaceholder() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F8F5F0' }}>
      <Text style={{ fontSize: 48, marginBottom: 12 }}>📋</Text>
      <Text style={{ fontSize: 18, fontWeight: '800', color: '#1A1A1A' }}>My Orders</Text>
      <Text style={{ fontSize: 14, color: '#888', marginTop: 8 }}>No orders yet</Text>
    </View>
  );
}

function AccountPlaceholder() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F8F5F0' }}>
      <Text style={{ fontSize: 48, marginBottom: 12 }}>👤</Text>
      <Text style={{ fontSize: 18, fontWeight: '800', color: '#1A1A1A' }}>My Account</Text>
      <Text style={{ fontSize: 14, color: '#888', marginTop: 8 }}>Profile & Settings</Text>
    </View>
  );
}

// Root Stack (allows Order modal over tabs)
function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen
        name="Order"
        component={OrderScreen}
        options={{
          presentation: 'modal',
          gestureEnabled: true,
          cardStyle: { borderTopLeftRadius: 20, borderTopRightRadius: 20 },
        }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </CartProvider>
  );
}
