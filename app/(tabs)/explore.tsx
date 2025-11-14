import { SearchBar } from '@/components/SearchBar';
import { borderRadius, spacing, typography } from '@/constants/theme';
import { useTheme } from '@/hooks/theme-context';
import { router } from 'expo-router';
import { Award, Package, Sparkles, TrendingUp } from 'lucide-react-native';
import React from 'react';
import {
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

const exploreCategories = [
  { id: '1', name: 'New Arrivals', icon: Sparkles, color: '#FF6B6B' },
  { id: '2', name: 'Best Sellers', icon: TrendingUp, color: '#4ECDC4' },
  { id: '3', name: 'Top Rated', icon: Award, color: '#FFD93D' },
  { id: '4', name: 'Deals', icon: Package, color: '#6C5CE7' },
];

const collections = [
  {
    id: '1',
    name: 'Summer Collection',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800',
    count: 120,
  },
  {
    id: '2',
    name: 'Tech Essentials',
    image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=800',
    count: 85,
  },
  {
    id: '3',
    name: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800',
    count: 200,
  },
  {
    id: '4',
    name: 'Fitness Gear',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800',
    count: 65,
  },
];

export default function ExploreScreen() {
  const { colors } = useTheme();

  const handleSearch = () => {
    router.push('/search');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>
            Explore
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Discover amazing products
          </Text>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <TouchableOpacity onPress={handleSearch} activeOpacity={0.7}>
            <View pointerEvents="none">
              <SearchBar
                value=""
                onChangeText={() => {}}
                placeholder="What are you looking for?"
              />
            </View>
          </TouchableOpacity>
        </View>

        {/* Quick Categories */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Quick Access
          </Text>
          <View style={styles.categoriesGrid}>
            {exploreCategories.map((category) => {
              const Icon = category.icon;
              return (
                <TouchableOpacity
                  key={category.id}
                  style={[styles.categoryCard, { backgroundColor: colors.surface }]}
                  activeOpacity={0.7}
                >
                  <View style={[styles.iconContainer, { backgroundColor: category.color + '20' }]}>
                    <Icon size={24} color={category.color} />
                  </View>
                  <Text style={[styles.categoryName, { color: colors.text }]}>
                    {category.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Collections */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Featured Collections
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {collections.map((collection) => (
              <TouchableOpacity
                key={collection.id}
                style={styles.collectionCard}
                activeOpacity={0.9}
              >
                <Image source={{ uri: collection.image }} style={styles.collectionImage} />
                <View style={styles.collectionOverlay}>
                  <Text style={styles.collectionName}>{collection.name}</Text>
                  <Text style={styles.collectionCount}>{collection.count} items</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Trending Tags */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Trending Tags
          </Text>
          <View style={styles.tagsContainer}>
            {['Sustainable', 'Minimalist', 'Vintage', 'Smart Home', 'Organic', 'Handmade'].map((tag) => (
              <TouchableOpacity
                key={tag}
                style={[styles.tag, { backgroundColor: colors.primary + '20' }]}
              >
                <Text style={[styles.tagText, { color: colors.primary }]}>
                  #{tag}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  title: {
    ...typography.h1,
    fontWeight: '700',
  },
  subtitle: {
    ...typography.body,
    marginTop: spacing.xs,
  },
  searchContainer: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h3,
    fontWeight: '600',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.sm,
  },
  categoryCard: {
    width: (screenWidth - spacing.lg - spacing.md) / 2,
    padding: spacing.md,
    margin: spacing.xs,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  categoryName: {
    ...typography.caption,
    fontWeight: '500',
  },
  collectionCard: {
    width: 200,
    height: 250,
    marginLeft: spacing.md,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  collectionImage: {
    width: '100%',
    height: '100%',
  },
  collectionOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.md,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  collectionName: {
    ...typography.body,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  collectionCount: {
    ...typography.caption,
    color: '#FFFFFF',
    marginTop: spacing.xs,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.md,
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
});