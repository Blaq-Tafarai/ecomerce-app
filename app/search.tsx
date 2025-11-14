import { CategoryFilter } from '@/components/CategoryFilter';
import { ProductCard } from '@/components/ProductCard';
import { SearchBar } from '@/components/SearchBar';
import { spacing, typography } from '@/constants/theme';
import { useTheme } from '@/hooks/theme-context';
import { categories, mockProducts } from '@/mocks/products';
import { router } from 'expo-router';
import { ArrowLeft, Filter } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SearchScreen() {
  const { colors } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = useMemo(() => {
    let filtered = mockProducts;
    
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }
    
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    return filtered;
  }, [searchQuery, selectedCategory]);

  const recentSearches = ['Headphones', 'Backpack', 'Smart Watch', 'Yoga Mat'];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.text} />
        </TouchableOpacity>
        
        <View style={styles.searchContainer}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search products..."
          />
        </View>
        
        <TouchableOpacity>
          <Filter size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* Categories */}
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <ScrollView  showsVerticalScrollIndicator={false}>
        {/* Recent Searches */}
        {searchQuery === '' && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Recent Searches
            </Text>
            <View style={styles.recentSearches}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {recentSearches.map((search) => (
                <TouchableOpacity
                  key={search}
                  style={[styles.recentSearchChip, { backgroundColor: colors.surface }]}
                  onPress={() => setSearchQuery(search)}
                >
                  <Text style={[styles.recentSearchText, { color: colors.text }]}>
                    {search}
                  </Text>
                </TouchableOpacity>
              ))}
              </ScrollView>
            </View>
          </View>
        )}

        {/* Search Results */}
        {searchQuery !== '' && (
          <View style={styles.section}>
            <Text style={[styles.resultCount, { color: colors.textSecondary }]}>
              {filteredProducts.length} results for "{searchQuery}"
            </Text>
          </View>
        )}

        {/* Products Grid */}
        <View style={styles.productsGrid}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </View>

        {/* No Results */}
        {searchQuery !== '' && filteredProducts.length === 0 && (
          <View style={styles.noResults}>
            <Text style={[styles.noResultsText, { color: colors.textSecondary }]}>
              No products found for "{searchQuery}"
            </Text>
            <Text style={[styles.noResultsSubtext, { color: colors.textSecondary }]}>
              Try searching with different keywords
            </Text>
          </View>
        )}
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
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  searchContainer: {
    flex: 1,
  },
  section: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    fontWeight: '600',
    marginBottom: spacing.md,
  },
  recentSearches: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  recentSearchChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  recentSearchText: {
    ...typography.caption,
  },
  resultCount: {
    ...typography.body,
    marginTop: spacing.sm,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.sm,
    justifyContent: 'space-between',
  },
  noResults: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  noResultsText: {
    ...typography.h3,
  },
  noResultsSubtext: {
    ...typography.body,
    marginTop: spacing.sm,
  },
});