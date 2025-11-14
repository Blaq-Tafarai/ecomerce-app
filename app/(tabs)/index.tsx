import { Banner } from '@/components/Banner';
import { CategoryFilter } from '@/components/CategoryFilter';
import { ProductCard } from '@/components/ProductCard';
import { SearchBar } from '@/components/SearchBar';
import { spacing, typography } from '@/constants/theme';
import { useCart } from '@/hooks/cart-context';
import { useTheme } from '@/hooks/theme-context';
import { bannerImages, categories, mockProducts } from '@/mocks/products';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Bell, Moon, ShoppingCart, Sun, Zap } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Platform,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function HomeScreen() {
  const { colors, toggleTheme, mode } = useTheme();
  const { itemCount } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [refreshing, setRefreshing] = useState(false);

  const filteredProducts = useMemo(() => {
    let filtered = mockProducts;

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    return filtered;
  }, [selectedCategory]);

  const featuredProducts = mockProducts.filter(p => p.featured);
  const trendingProducts = mockProducts.filter(p => p.trending);

  const handleCartPress = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.push('/cart');
  };

  const handleSearchPress = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.push('/search');
  };

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  const getThemeIcon = () => {
    switch(mode) {
      case 'light': return <Sun size={20} color={colors.text} />;
      case 'dark': return <Moon size={20} color={colors.text} />;
      case 'auto': return <Zap size={20} color={colors.text} />;
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.background }]}>
          <View>
            <Text style={[styles.greeting, { color: colors.textSecondary }]}>
              Welcome back,
            </Text>
            <Text style={[styles.userName, { color: colors.text }]}>
              Shopping Explorer 👋
            </Text>
          </View>
          
          <View style={styles.headerActions}>
            <TouchableOpacity onPress={toggleTheme} style={styles.iconButton}>
              {getThemeIcon()}
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Bell size={20} color={colors.text} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleCartPress} style={styles.iconButton}>
              <ShoppingCart size={20} color={colors.text} />
              {itemCount > 0 && (
                <View style={[styles.cartBadge, { backgroundColor: colors.error }]}>
                  <Text style={styles.cartBadgeText}>{itemCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TouchableOpacity onPress={handleSearchPress} activeOpacity={0.7}>
            <View pointerEvents="none">
              <SearchBar
                value=""
                onChangeText={() => {}}
                placeholder="Search amazing products..."
              />
            </View>
          </TouchableOpacity>
        </View>

        {/* Banner */}
        <Banner items={bannerImages} />

        {/* Categories */}
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Featured Section */}
        {selectedCategory === 'All' && featuredProducts.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Featured Products
              </Text>
              <TouchableOpacity onPress={() => router.push('/customer-products')}>
                <Text style={[styles.seeAll, { color: colors.primary }]}>
                  See All
                </Text>
              </TouchableOpacity>
            </View>
            
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={featuredProducts}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={{ marginRight: spacing.md }}>
                  <ProductCard product={item} width={160} />
                </View>
              )}
              contentContainerStyle={{ paddingHorizontal: spacing.md }}
            />
          </View>
        )}

        {/* Trending Section */}
        {selectedCategory === 'All' && trendingProducts.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Trending Now 🔥
              </Text>
              <TouchableOpacity>
                <Text style={[styles.seeAll, { color: colors.primary }]}>
                  See All
                </Text>
              </TouchableOpacity>
            </View>
            
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={trendingProducts}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={{ marginRight: spacing.md }}>
                  <ProductCard product={item} width={160} />
                </View>
              )}
              contentContainerStyle={{ paddingHorizontal: spacing.md }}
            />
          </View>
        )}

        {/* All Products */}
        {/* <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              {selectedCategory === 'All' ? 'All Products' : selectedCategory}
            </Text>
            <Text style={[styles.productCount, { color: colors.textSecondary }]}>
              {filteredProducts.length} items
            </Text>
          </View>
          
          <View style={styles.productsGrid}>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </View>
        </View> */}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  greeting: {
    ...typography.caption,
  },
  userName: {
    ...typography.h3,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    marginLeft: spacing.md,
    position: 'relative',
  },
  cartBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  searchContainer: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.h2,
    fontWeight: '700',
  },
  seeAll: {
    ...typography.body,
    fontWeight: '500',
  },
  productCount: {
    ...typography.caption,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.sm,
    justifyContent: 'space-between',
  },
});