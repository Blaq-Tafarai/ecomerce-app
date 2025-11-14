import { borderRadius, spacing, typography } from '@/constants/theme';
import { useTheme } from '@/hooks/theme-context';
import { useWishlist } from '@/hooks/wishlist-context';
import { mockProducts } from '@/mocks/products';
import { Product } from '@/types/product';
import { router } from 'expo-router';
import { Heart } from 'lucide-react-native';
import React from 'react';
import {
    FlatList,
    Image,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function WishlistScreen() {
  const { colors } = useTheme();
  const { wishlist, toggleWishlist } = useWishlist();

  // Get wishlist products
  const wishlistProducts = mockProducts.filter(product => wishlist.includes(product.id));

  const renderProductItem = ({ item }: { item: Product }) => (
    <TouchableOpacity
      style={[styles.productCard, { backgroundColor: colors.surface }]}
      onPress={() => router.push(`/product/${item.id}`)}
    >
      <Image source={{ uri: item.images[0] }} style={styles.productImage} />
      <View style={styles.productInfo}>
        <Text style={[styles.productName, { color: colors.text }]} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={[styles.productBrand, { color: colors.textSecondary }]}>
          {item.brand}
        </Text>
        <View style={styles.priceContainer}>
          <Text style={[styles.productPrice, { color: colors.primary }]}>
            ${item.price.toFixed(2)}
          </Text>
          {item.originalPrice && (
            <Text style={[styles.originalPrice, { color: colors.textSecondary }]}>
              ${item.originalPrice.toFixed(2)}
            </Text>
          )}
        </View>
      </View>
      <TouchableOpacity
        style={[styles.wishlistButton, { backgroundColor: colors.error + '20' }]}
        onPress={() => toggleWishlist(item.id)}
      >
        <Heart size={20} color={colors.error} fill={colors.error} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          My Wishlist ({wishlistProducts.length})
        </Text>
      </View>

      {wishlistProducts.length > 0 ? (
        <FlatList
          data={wishlistProducts}
          renderItem={renderProductItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          numColumns={2}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Heart size={64} color={colors.textSecondary} />
          <Text style={[styles.emptyTitle, { color: colors.text }]}>
            Your wishlist is empty
          </Text>
          <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
            Add items you love to your wishlist to keep track of them
          </Text>
          <TouchableOpacity
            style={[styles.shopButton, { backgroundColor: colors.primary }]}
            onPress={() => router.push('/')}
          >
            <Text style={styles.shopButtonText}>Start Shopping</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  title: {
    ...typography.h2,
    fontWeight: '700',
  },
  listContainer: {
    padding: spacing.lg,
  },
  productCard: {
    flex: 1,
    margin: spacing.xs,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  productImage: {
    width: '100%',
    height: 120,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  productBrand: {
    ...typography.caption,
    marginBottom: spacing.sm,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  productPrice: {
    ...typography.h3,
    fontWeight: '700',
    marginRight: spacing.sm,
  },
  originalPrice: {
    ...typography.caption,
    textDecorationLine: 'line-through',
  },
  wishlistButton: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  emptyTitle: {
    ...typography.h2,
    fontWeight: '600',
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    ...typography.body,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: spacing.lg,
  },
  shopButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
  },
  shopButtonText: {
    ...typography.body,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
