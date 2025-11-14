import { borderRadius, spacing, typography } from '@/constants/theme';
import { useCart } from '@/hooks/cart-context';
import { useTheme } from '@/hooks/theme-context';
import { useWishlist } from '@/hooks/wishlist-context';
import { Product } from '@/types/product';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Heart, ShoppingCart } from 'lucide-react-native';
import React from 'react';
import {
    Dimensions,
    Image,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface ProductCardProps {
  product: Product;
  width?: number;
}

const { width: screenWidth } = Dimensions.get('window');

export const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  width = (screenWidth - spacing.lg - spacing.md) / 2 
}) => {
  const { colors } = useTheme();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);

  const handlePress = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.push(`/product/${product.id}`);
  };

  const handleAddToCart = async (e: any) => {
    e.stopPropagation();
    await addToCart(product, 1);
  };

  const handleToggleWishlist = async (e: any) => {
    e.stopPropagation();
    await toggleWishlist(product.id);
  };

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <TouchableOpacity 
      style={[styles.container, { width, backgroundColor: colors.surface }]}
      onPress={handlePress}
      activeOpacity={0.9}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: product.images[0] }} style={styles.image} />
        {discount > 0 && (
          <View style={[styles.badge, { backgroundColor: colors.error }]}>
            <Text style={styles.badgeText}>-{discount}%</Text>
          </View>
        )}
        <TouchableOpacity 
          style={[styles.wishlistButton, { backgroundColor: colors.surface }]}
          onPress={handleToggleWishlist}
        >
          <Heart 
            size={18} 
            color={isWishlisted ? colors.error : colors.textSecondary}
            fill={isWishlisted ? colors.error : 'transparent'}
          />
        </TouchableOpacity>
      </View>
      
      <View style={styles.content}>
        <Text style={[styles.brand, { color: colors.textSecondary }]}>
          {product.brand}
        </Text>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={2}>
          {product.name}
        </Text>
        
        <View style={styles.ratingContainer}>
          <Text style={[styles.rating, { color: colors.text }]}>⭐ {product.rating}</Text>
          <Text style={[styles.reviews, { color: colors.textSecondary }]}>
            ({product.reviews})
          </Text>
        </View>
        
        <View style={styles.footer}>
          <View style={styles.priceContainer}>
            <Text style={[styles.price, { color: colors.text }]}>
              ${product.price}
            </Text>
            {product.originalPrice && (
              <Text style={[styles.originalPrice, { color: colors.textSecondary }]}>
                ${product.originalPrice}
              </Text>
            )}
          </View>
          
          <TouchableOpacity 
            style={[styles.cartButton, { backgroundColor: colors.primary }]}
            onPress={handleAddToCart}
          >
            <ShoppingCart size={16} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    aspectRatio: 1,
  },
  image: {
    width: '100%',
    height: '100%',
    borderTopLeftRadius: borderRadius.lg,
    borderTopRightRadius: borderRadius.lg,
  },
  badge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: typography.small.fontSize,
    fontWeight: '600',
  },
  wishlistButton: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 32,
    height: 32,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  content: {
    padding: spacing.md,
  },
  brand: {
    ...typography.small,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  name: {
    ...typography.body,
    fontWeight: '500',
    marginTop: spacing.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  rating: {
    ...typography.caption,
    fontWeight: '500',
  },
  reviews: {
    ...typography.small,
    marginLeft: spacing.xs,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  priceContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  price: {
    ...typography.h3,
    fontWeight: '700',
  },
  originalPrice: {
    ...typography.caption,
    textDecorationLine: 'line-through',
    marginLeft: spacing.xs,
  },
  cartButton: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
});