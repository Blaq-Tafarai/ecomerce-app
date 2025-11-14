import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

export const [WishlistProvider, useWishlist] = createContextHook(() => {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem('wishlist').then((stored) => {
      if (stored) {
        setWishlist(JSON.parse(stored));
      }
      setIsLoading(false);
    });
  }, []);

  const saveWishlist = async (newWishlist: string[]) => {
    await AsyncStorage.setItem('wishlist', JSON.stringify(newWishlist));
  };

  const toggleWishlist = async (productId: string) => {
    if (Platform.OS !== 'web') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    
    let newWishlist: string[];
    if (wishlist.includes(productId)) {
      newWishlist = wishlist.filter(id => id !== productId);
    } else {
      newWishlist = [...wishlist, productId];
    }
    
    setWishlist(newWishlist);
    await saveWishlist(newWishlist);
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const clearWishlist = async () => {
    setWishlist([]);
    await AsyncStorage.removeItem('wishlist');
  };

  return {
    wishlist,
    toggleWishlist,
    isInWishlist,
    clearWishlist,
    isLoading,
  };
});