import { borderRadius, spacing, typography } from '@/constants/theme';
import { useCart } from '@/hooks/cart-context';
import { useTheme } from '@/hooks/theme-context';
import { useWishlist } from '@/hooks/wishlist-context';
import { mockProducts } from '@/mocks/products';
import * as Haptics from 'expo-haptics';
import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, Heart, Share2, ShoppingCart, Star } from 'lucide-react-native';
import React, { useState } from 'react';
import {
    Dimensions,
    Image,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const { colors } = useTheme();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [selectedImage, setSelectedImage] = useState(0);
  
  const product = mockProducts.find(p => p.id === id);
  
  if (!product) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <Text>Product not found</Text>
      </SafeAreaView>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = async () => {
    if (Platform.OS !== 'web') {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    await addToCart(product, 1);
    router.push('/bag');
  };

  const handleToggleWishlist = async () => {
    await toggleWishlist(product.id);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image Gallery */}
        <View style={styles.imageContainer}>
          <Image 
            source={{ uri: product.images[selectedImage] }} 
            style={styles.mainImage}
          />
          
          {/* Header Overlay */}
          <View style={styles.headerOverlay}>
            <TouchableOpacity 
              style={[styles.headerButton, { backgroundColor: colors.surface }]}
              onPress={() => router.back()}
            >
              <ArrowLeft size={20} color={colors.text} />
            </TouchableOpacity>
            
            <View style={styles.headerRight}>
              <TouchableOpacity 
                style={[styles.headerButton, { backgroundColor: colors.surface }]}
                onPress={handleToggleWishlist}
              >
                <Heart 
                  size={20} 
                  color={isWishlisted ? colors.error : colors.text}
                  fill={isWishlisted ? colors.error : 'transparent'}
                />
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.headerButton, { backgroundColor: colors.surface }]}
              >
                <Share2 size={20} color={colors.text} />
              </TouchableOpacity>
            </View>
          </View>

          {discount > 0 && (
            <View style={[styles.discountBadge, { backgroundColor: colors.error }]}>
              <Text style={styles.discountText}>-{discount}%</Text>
            </View>
          )}
        </View>

        {/* Image Thumbnails */}
        {product.images.length > 1 && (
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.thumbnails}
          >
            {product.images.map((image, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setSelectedImage(index)}
                style={[
                  styles.thumbnail,
                  { borderColor: selectedImage === index ? colors.primary : colors.border }
                ]}
              >
                <Image source={{ uri: image }} style={styles.thumbnailImage} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* Product Info */}
        <View style={styles.content}>
          <Text style={[styles.brand, { color: colors.textSecondary }]}>
            {product.brand}
          </Text>
          <Text style={[styles.name, { color: colors.text }]}>
            {product.name}
          </Text>

          {/* Rating */}
          <View style={styles.ratingContainer}>
            <View style={styles.stars}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={16}
                  color="#FFD700"
                  fill={star <= Math.floor(product.rating) ? "#FFD700" : "transparent"}
                />
              ))}
            </View>
            <Text style={[styles.rating, { color: colors.text }]}>
              {product.rating}
            </Text>
            <Text style={[styles.reviews, { color: colors.textSecondary }]}>
              ({product.reviews} reviews)
            </Text>
          </View>

          {/* Price */}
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

          {/* Description */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Description
            </Text>
            <Text style={[styles.description, { color: colors.textSecondary }]}>
              {product.description}
            </Text>
          </View>

          {/* Tags */}
          <View style={styles.tags}>
            {product.tags.map((tag) => (
              <View 
                key={tag}
                style={[styles.tag, { backgroundColor: colors.primary + '20' }]}
              >
                <Text style={[styles.tagText, { color: colors.primary }]}>
                  {tag}
                </Text>
              </View>
            ))}
          </View>

          {/* Features */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Key Features
            </Text>
            <View style={styles.features}>
              <Text style={[styles.feature, { color: colors.textSecondary }]}>
                • Premium Quality Materials
              </Text>
              <Text style={[styles.feature, { color: colors.textSecondary }]}>
                • 1 Year Warranty
              </Text>
              <Text style={[styles.feature, { color: colors.textSecondary }]}>
                • Free Shipping & Returns
              </Text>
              <Text style={[styles.feature, { color: colors.textSecondary }]}>
                • Eco-Friendly Packaging
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={[styles.bottomBar, { backgroundColor: colors.surface }]}>
        <View style={styles.bottomPrice}>
          <Text style={[styles.bottomPriceLabel, { color: colors.textSecondary }]}>
            Total Price
          </Text>
          <Text style={[styles.bottomPriceValue, { color: colors.text }]}>
            ${product.price}
          </Text>
        </View>
        
        <TouchableOpacity 
          style={[styles.addToCartButton, { backgroundColor: colors.primary }]}
          onPress={handleAddToCart}
        >
          <ShoppingCart size={20} color="#FFFFFF" />
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageContainer: {
    position: 'relative',
    width: screenWidth,
    height: screenWidth,
  },
  mainImage: {
    width: '100%',
    height: '100%',
  },
  headerOverlay: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    right: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerRight: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  discountBadge: {
    position: 'absolute',
    bottom: spacing.md,
    left: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
  },
  discountText: {
    color: '#FFFFFF',
    ...typography.body,
    fontWeight: '700',
  },
  thumbnails: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  thumbnail: {
    width: 60,
    height: 60,
    marginRight: spacing.sm,
    borderRadius: borderRadius.md,
    borderWidth: 2,
    overflow: 'hidden',
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
  },
  content: {
    padding: spacing.md,
  },
  brand: {
    ...typography.caption,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  name: {
    ...typography.h2,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  stars: {
    flexDirection: 'row',
    marginRight: spacing.sm,
  },
  rating: {
    ...typography.body,
    fontWeight: '600',
  },
  reviews: {
    ...typography.caption,
    marginLeft: spacing.xs,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
  },
  price: {
    ...typography.h1,
    fontWeight: '700',
  },
  originalPrice: {
    ...typography.h3,
    textDecorationLine: 'line-through',
    marginLeft: spacing.sm,
  },
  section: {
    marginTop: spacing.lg,
  },
  sectionTitle: {
    ...typography.h3,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  description: {
    ...typography.body,
    lineHeight: 24,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.md,
  },
  tag: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  tagText: {
    ...typography.caption,
    fontWeight: '500',
  },
  features: {
    marginTop: spacing.sm,
  },
  feature: {
    ...typography.body,
    marginBottom: spacing.sm,
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  bottomPrice: {
    flex: 1,
  },
  bottomPriceLabel: {
    ...typography.caption,
  },
  bottomPriceValue: {
    ...typography.h3,
    fontWeight: '700',
  },
  addToCartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    gap: spacing.sm,
  },
  addToCartText: {
    ...typography.body,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});