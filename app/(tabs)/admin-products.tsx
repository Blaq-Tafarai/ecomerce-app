import { borderRadius, spacing, typography } from '@/constants/theme';
import { useTheme } from '@/hooks/theme-context';
import { mockProducts } from '@/mocks/products';
import { Product } from '@/types/product';
import { router } from 'expo-router';
import { Edit, Plus, Trash2 } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Alert,
  Dimensions,
  FlatList,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

export default function AdminProductsScreen() {
  const [showAddProduct, setShowAddProduct] = useState(false);
  const { colors } = useTheme();
  const [products, setProducts] = useState<Product[]>(mockProducts);

  const [productForm, setProductForm] = useState({
      name: '',
      price: '',
      category: '',
      description: '',
    });
  

  const handleEditProduct = (product: Product) => {
    Alert.alert('Edit Product', `Edit ${product.name}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Edit', onPress: () => console.log('Edit product:', product.id) },
    ]);
  };

  const handleDeleteProduct = (product: Product) => {
    Alert.alert(
      'Delete Product',
      `Are you sure you want to delete "${product.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setProducts(products.filter(p => p.id !== product.id));
            Alert.alert('Success', 'Product deleted successfully!');
          }
        }
      ]
    );
  };

  const handleAddProduct = () => {
    router.push('/(tabs)/admin');
  };

  const renderProduct = ({ item }: { item: Product }) => (
    <View style={[styles.productCard, { backgroundColor: colors.surface }]}>
      <View style={styles.productHeader}>
        <View style={styles.productInfo}>
          <Text style={[styles.productName, { color: colors.text }]} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={[styles.productBrand, { color: colors.textSecondary }]}>
            {item.brand}
          </Text>
        </View>
        <View style={styles.productActions}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: colors.primary + '20' }]}
            onPress={() => handleEditProduct(item)}
          >
            <Edit size={16} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: colors.error + '20' }]}
            onPress={() => handleDeleteProduct(item)}
          >
            <Trash2 size={16} color={colors.error} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.productDetails}>
        <Text style={[styles.productPrice, { color: colors.primary }]}>
          ${item.price.toFixed(2)}
        </Text>
        <Text style={[styles.productCategory, { color: colors.textSecondary }]}>
          {item.category}
        </Text>
        <Text style={[styles.productStock, { color: item.inStock ? colors.success : colors.error }]}>
          {item.inStock ? 'In Stock' : 'Out of Stock'}
        </Text>
      </View>

      <Text style={[styles.productDescription, { color: colors.textSecondary }]} numberOfLines={2}>
        {item.description}
      </Text>

      <View style={styles.productStats}>
        <Text style={[styles.statText, { color: colors.textSecondary }]}>
          ⭐ {item.rating} ({item.reviews} reviews)
        </Text>
        {item.featured && (
          <View style={[styles.featuredBadge, { backgroundColor: colors.primary }]}>
            <Text style={styles.featuredText}>Featured</Text>
          </View>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>
            Product Management
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {products.length} products total
          </Text>
        </View>

        {/* Add Product Button */}
        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: colors.primary }]}
          onPress={() => setShowAddProduct(true)}
        >
          <Plus size={20} color="#FFFFFF" />
          <Text style={styles.addButtonText}>Add New Product</Text>
        </TouchableOpacity>

        {/* Products List */}
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          renderItem={renderProduct}
          contentContainerStyle={styles.productsList}
          showsVerticalScrollIndicator={false}
          scrollEnabled={false}
        />
      </ScrollView>

       <Modal
              visible={showAddProduct}
              animationType="slide"
              transparent={true}
              onRequestClose={() => setShowAddProduct(false)}
            >
              <View style={styles.modalOverlay}>
                <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
                  <View style={styles.modalHeader}>
                    <Text style={[styles.modalTitle, { color: colors.text }]}>Add New Product</Text>
                    <TouchableOpacity onPress={() => setShowAddProduct(false)}>
                      <Text style={[styles.closeButton, { color: colors.textSecondary }]}>✕</Text>
                    </TouchableOpacity>
                  </View>
      
                  <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
                    <View style={styles.formGroup}>
                      <Text style={[styles.label, { color: colors.text }]}>Product Name*</Text>
                      <TextInput
                        style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
                        placeholder="Enter product name"
                        placeholderTextColor={colors.textSecondary}
                        value={productForm.name}
                        onChangeText={(text) => setProductForm({ ...productForm, name: text })}
                      />
                    </View>
      
                    <View style={styles.formGroup}>
                      <Text style={[styles.label, { color: colors.text }]}>Price*</Text>
                      <TextInput
                        style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
                        placeholder="$0.00"
                        placeholderTextColor={colors.textSecondary}
                        keyboardType="decimal-pad"
                        value={productForm.price}
                        onChangeText={(text) => setProductForm({ ...productForm, price: text })}
                      />
                    </View>
      
                    <View style={styles.formGroup}>
                      <Text style={[styles.label, { color: colors.text }]}>Category</Text>
                      <TextInput
                        style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
                        placeholder="e.g., Electronics, Fashion"
                        placeholderTextColor={colors.textSecondary}
                        value={productForm.category}
                        onChangeText={(text) => setProductForm({ ...productForm, category: text })}
                      />
                    </View>
      
                    <View style={styles.formGroup}>
                      <Text style={[styles.label, { color: colors.text }]}>Description</Text>
                      <TextInput
                        style={[styles.input, styles.textArea, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
                        placeholder="Product description"
                        placeholderTextColor={colors.textSecondary}
                        multiline
                        numberOfLines={4}
                        value={productForm.description}
                        onChangeText={(text) => setProductForm({ ...productForm, description: text })}
                      />
                    </View>
      
                    <TouchableOpacity
                      style={[styles.submitButton, { backgroundColor: colors.primary }]}
                      onPress={handleAddProduct}
                    >
                      <Text style={styles.submitButtonText}>Add Product</Text>
                    </TouchableOpacity>
                  </ScrollView>
                </View>
              </View>
            </Modal>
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
    ...typography.h2,
    fontWeight: '700',
  },
  subtitle: {
    ...typography.body,
    marginTop: spacing.xs,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: spacing.md,
    marginVertical: spacing.md,
    padding: spacing.md,
    borderRadius: borderRadius.full,
    gap: spacing.sm,
  },
  addButtonText: {
    ...typography.body,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  productsList: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  productCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  productInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  productName: {
    ...typography.h3,
    fontWeight: '600',
  },
  productBrand: {
    ...typography.caption,
    marginTop: spacing.xs,
  },
  productActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionButton: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  productDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    gap: spacing.md,
  },
  productPrice: {
    ...typography.h3,
    fontWeight: '700',
  },
  productCategory: {
    ...typography.caption,
  },
  productStock: {
    ...typography.small,
    fontWeight: '500',
  },
  productDescription: {
    ...typography.body,
    marginBottom: spacing.sm,
    lineHeight: 20,
  },
  productStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statText: {
    ...typography.caption,
  },
  featuredBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  featuredText: {
    ...typography.small,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  modalTitle: {
    ...typography.h3,
    fontWeight: '700',
  },
  closeButton: {
    fontSize: 28,
    fontWeight: '300',
  },
  modalBody: {
    padding: spacing.lg,
  },
  formGroup: {
    marginBottom: spacing.md,
  },
  label: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  input: {
    ...typography.body,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  submitButton: {
    padding: spacing.md,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  submitButtonText: {
    ...typography.body,
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
