import { CartItem, Product } from '@/types/product';
import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

export const [CartProvider, useCart] = createContextHook(() => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem('cart').then((stored) => {
      if (stored) {
        setItems(JSON.parse(stored));
      }
      setIsLoading(false);
    });
  }, []);

  const saveCart = async (newItems: CartItem[]) => {
    await AsyncStorage.setItem('cart', JSON.stringify(newItems));
  };

  const addToCart = async (product: Product, quantity: number = 1) => {
    if (Platform.OS !== 'web') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    
    const existingIndex = items.findIndex(item => item.product.id === product.id);
    let newItems: CartItem[];
    
    if (existingIndex >= 0) {
      newItems = [...items];
      newItems[existingIndex].quantity += quantity;
    } else {
      newItems = [...items, { product, quantity }];
    }
    
    setItems(newItems);
    await saveCart(newItems);
  };

  const removeFromCart = async (productId: string) => {
    if (Platform.OS !== 'web') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    
    const newItems = items.filter(item => item.product.id !== productId);
    setItems(newItems);
    await saveCart(newItems);
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    if (quantity <= 0) {
      await removeFromCart(productId);
      return;
    }
    
    const newItems = items.map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    );
    setItems(newItems);
    await saveCart(newItems);
  };

  const clearCart = async () => {
    setItems([]);
    await AsyncStorage.removeItem('cart');
  };

  const total = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    total,
    itemCount,
    isLoading,
  };
});