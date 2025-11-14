import { borderRadius, spacing, typography } from '@/constants/theme';
import { useTheme } from '@/hooks/theme-context';
import { LinearGradient } from 'expo-linear-gradient';
import {
  BarChart3,
  DollarSign,
  Package,
  ShoppingCart,
  Users
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Alert,
  Dimensions,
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

const stats = [
  { id: '1', label: 'Total Sales', value: '$12,450', change: '+12%', icon: DollarSign, color: '#10B981' },
  { id: '2', label: 'Orders', value: '156', change: '+8%', icon: ShoppingCart, color: '#3B82F6' },
  { id: '3', label: 'Customers', value: '2,341', change: '+23%', icon: Users, color: '#8B5CF6' },
  { id: '4', label: 'Products', value: '89', change: '+5%', icon: Package, color: '#F59E0B' },
];

const recentOrders = [
  { id: '1', customer: 'Alice Johnson', amount: '$234.50', status: 'Delivered', time: '2 hours ago' },
  { id: '2', customer: 'Bob Smith', amount: '$189.00', status: 'Processing', time: '3 hours ago' },
  { id: '3', customer: 'Carol White', amount: '$567.80', status: 'Shipped', time: '5 hours ago' },
  { id: '4', customer: 'David Brown', amount: '$123.45', status: 'Pending', time: '1 day ago' },
];

const topProducts = [
  { id: '1', name: 'Wireless Headphones', sales: 45, revenue: '$13,455' },
  { id: '2', name: 'Smart Watch', sales: 38, revenue: '$9,462' },
  { id: '3', name: 'Leather Backpack', sales: 32, revenue: '$6,048' },
  { id: '4', name: 'Yoga Mat', sales: 28, revenue: '$2,236' },
];

export default function AdminScreen() {
  const { colors } = useTheme();
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [productForm, setProductForm] = useState({
    name: '',
    price: '',
    category: '',
    description: '',
  });

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Delivered': return '#10B981';
      case 'Processing': return '#3B82F6';
      case 'Shipped': return '#F59E0B';
      case 'Pending': return '#6B7280';
      default: return colors.textSecondary;
    }
  };

  const handleAddProduct = () => {
    if (!productForm.name || !productForm.price) {
      Alert.alert('Error', 'Please fill in product name and price');
      return;
    }
    console.log('Adding product:', productForm);
    Alert.alert('Success', `Product "${productForm.name}" added successfully!`);
    setProductForm({ name: '', price: '', category: '', description: '' });
    setShowAddProduct(false);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>
            Admin Dashboard
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Welcome back, Admin
          </Text>
        </View>

        {/* Revenue Card */}
        <LinearGradient
          colors={[colors.primary, colors.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.revenueCard}
        >
          <View style={styles.revenueHeader}>
            <Text style={styles.revenueLabel}>Total Revenue</Text>
            <BarChart3 size={24} color="#FFFFFF" />
          </View>
          <Text style={styles.revenueValue}>$45,678.90</Text>
          <View style={styles.revenueFooter}>
            <Text style={styles.revenueChange}>↑ 18% from last month</Text>
            <TouchableOpacity>
              <Text style={styles.viewDetails}>View Details →</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <TouchableOpacity
                key={stat.id}
                style={[styles.statCard, { backgroundColor: colors.surface }]}
                activeOpacity={0.7}
              >
                <View style={[styles.statIcon, { backgroundColor: stat.color + '20' }]}>
                  <Icon size={20} color={stat.color} />
                </View>
                <Text style={[styles.statValue, { color: colors.text }]}>
                  {stat.value}
                </Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                  {stat.label}
                </Text>
                <Text style={[styles.statChange, { color: stat.color }]}>
                  {stat.change}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Recent Orders */}
        <View style={[styles.section, { backgroundColor: colors.surface }]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Recent Orders
            </Text>
            <TouchableOpacity>
              <Text style={[styles.seeAll, { color: colors.primary }]}>
                See All
              </Text>
            </TouchableOpacity>
          </View>

          {recentOrders.map((order, index) => (
            <View
              key={order.id}
              style={[
                styles.orderItem,
                index < recentOrders.length - 1 && { borderBottomColor: colors.border }
              ]}
            >
              <View style={styles.orderLeft}>
                <Text style={[styles.customerName, { color: colors.text }]}>
                  {order.customer}
                </Text>
                <Text style={[styles.orderTime, { color: colors.textSecondary }]}>
                  {order.time}
                </Text>
              </View>
              <View style={styles.orderRight}>
                <Text style={[styles.orderAmount, { color: colors.text }]}>
                  {order.amount}
                </Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) + '20' }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>
                    {order.status}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Top Products */}
        <View style={[styles.section, { backgroundColor: colors.surface }]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Top Products
            </Text>
            <TouchableOpacity>
              <Text style={[styles.seeAll, { color: colors.primary }]}>
                View All
              </Text>
            </TouchableOpacity>
          </View>

          {topProducts.map((product, index) => (
            <View
              key={product.id}
              style={[
                styles.productItem,
                index < topProducts.length - 1 && { borderBottomColor: colors.border }
              ]}
            >
              <View style={styles.productLeft}>
                <Text style={[styles.productName, { color: colors.text }]}>
                  {product.name}
                </Text>
                <Text style={[styles.productSales, { color: colors.textSecondary }]}>
                  {product.sales} sales
                </Text>
              </View>
              <Text style={[styles.productRevenue, { color: colors.primary }]}>
                {product.revenue}
              </Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: colors.primary }]}
            onPress={() => setShowAddProduct(true)}
          >
            <Package size={20} color="#FFFFFF" />
            <Text style={styles.actionText}>Add Product</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: '#8B5CF6' }]}
            onPress={() => setShowAnalytics(true)}
          >
            <BarChart3 size={20} color="#FFFFFF" />
            <Text style={styles.actionText}>View Analytics</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Add Product Modal */}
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

      {/* Analytics Modal */}
      <Modal
        visible={showAnalytics}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowAnalytics(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Detailed Analytics</Text>
              <TouchableOpacity onPress={() => setShowAnalytics(false)}>
                <Text style={[styles.closeButton, { color: colors.textSecondary }]}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              {/* Sales Overview */}
              <View style={[styles.analyticsCard, { backgroundColor: colors.surface }]}>
                <Text style={[styles.analyticsCardTitle, { color: colors.text }]}>Sales Overview</Text>
                <View style={styles.analyticsRow}>
                  <Text style={[styles.analyticsLabel, { color: colors.textSecondary }]}>Today</Text>
                  <Text style={[styles.analyticsValue, { color: colors.text }]}>$2,456</Text>
                </View>
                <View style={styles.analyticsRow}>
                  <Text style={[styles.analyticsLabel, { color: colors.textSecondary }]}>This Week</Text>
                  <Text style={[styles.analyticsValue, { color: colors.text }]}>$18,234</Text>
                </View>
                <View style={styles.analyticsRow}>
                  <Text style={[styles.analyticsLabel, { color: colors.textSecondary }]}>This Month</Text>
                  <Text style={[styles.analyticsValue, { color: colors.text }]}>$45,678</Text>
                </View>
              </View>

              {/* Customer Insights */}
              <View style={[styles.analyticsCard, { backgroundColor: colors.surface }]}>
                <Text style={[styles.analyticsCardTitle, { color: colors.text }]}>Customer Insights</Text>
                <View style={styles.analyticsRow}>
                  <Text style={[styles.analyticsLabel, { color: colors.textSecondary }]}>New Customers</Text>
                  <Text style={[styles.analyticsValue, { color: '#10B981' }]}>+234</Text>
                </View>
                <View style={styles.analyticsRow}>
                  <Text style={[styles.analyticsLabel, { color: colors.textSecondary }]}>Returning Customers</Text>
                  <Text style={[styles.analyticsValue, { color: colors.text }]}>2,107</Text>
                </View>
                <View style={styles.analyticsRow}>
                  <Text style={[styles.analyticsLabel, { color: colors.textSecondary }]}>Average Order Value</Text>
                  <Text style={[styles.analyticsValue, { color: colors.text }]}>$87.50</Text>
                </View>
              </View>

              {/* Product Performance */}
              <View style={[styles.analyticsCard, { backgroundColor: colors.surface }]}>
                <Text style={[styles.analyticsCardTitle, { color: colors.text }]}>Product Performance</Text>
                <View style={styles.analyticsRow}>
                  <Text style={[styles.analyticsLabel, { color: colors.textSecondary }]}>Best Seller</Text>
                  <Text style={[styles.analyticsValue, { color: colors.text }]}>Wireless Headphones</Text>
                </View>
                <View style={styles.analyticsRow}>
                  <Text style={[styles.analyticsLabel, { color: colors.textSecondary }]}>Low Stock Items</Text>
                  <Text style={[styles.analyticsValue, { color: '#F59E0B' }]}>12 items</Text>
                </View>
                <View style={styles.analyticsRow}>
                  <Text style={[styles.analyticsLabel, { color: colors.textSecondary }]}>Out of Stock</Text>
                  <Text style={[styles.analyticsValue, { color: '#EF4444' }]}>3 items</Text>
                </View>
              </View>

              {/* Traffic Sources */}
              <View style={[styles.analyticsCard, { backgroundColor: colors.surface }]}>
                <Text style={[styles.analyticsCardTitle, { color: colors.text }]}>Traffic Sources</Text>
                <View style={styles.analyticsRow}>
                  <Text style={[styles.analyticsLabel, { color: colors.textSecondary }]}>Direct</Text>
                  <Text style={[styles.analyticsValue, { color: colors.text }]}>45%</Text>
                </View>
                <View style={styles.analyticsRow}>
                  <Text style={[styles.analyticsLabel, { color: colors.textSecondary }]}>Social Media</Text>
                  <Text style={[styles.analyticsValue, { color: colors.text }]}>32%</Text>
                </View>
                <View style={styles.analyticsRow}>
                  <Text style={[styles.analyticsLabel, { color: colors.textSecondary }]}>Search Engines</Text>
                  <Text style={[styles.analyticsValue, { color: colors.text }]}>23%</Text>
                </View>
              </View>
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
  revenueCard: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.md,
    padding: spacing.lg,
    borderRadius: borderRadius.xl,
  },
  revenueHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  revenueLabel: {
    ...typography.body,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  revenueValue: {
    ...typography.h1,
    color: '#FFFFFF',
    fontWeight: '700',
    marginVertical: spacing.sm,
  },
  revenueFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  revenueChange: {
    ...typography.caption,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  viewDetails: {
    ...typography.caption,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.md,
  },
  statCard: {
    width: (screenWidth - spacing.lg - spacing.md) / 2,
    padding: spacing.md,
    margin: spacing.xs,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  statValue: {
    ...typography.h3,
    fontWeight: '700',
  },
  statLabel: {
    ...typography.caption,
    marginTop: spacing.xs,
  },
  statChange: {
    ...typography.small,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
  section: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    fontWeight: '600',
  },
  seeAll: {
    ...typography.caption,
    fontWeight: '500',
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
  },
  orderLeft: {
    flex: 1,
  },
  customerName: {
    ...typography.body,
    fontWeight: '500',
  },
  orderTime: {
    ...typography.caption,
    marginTop: spacing.xs,
  },
  orderRight: {
    alignItems: 'flex-end',
  },
  orderAmount: {
    ...typography.body,
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
    marginTop: spacing.xs,
  },
  statusText: {
    ...typography.small,
    fontWeight: '500',
  },
  productItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
  },
  productLeft: {
    flex: 1,
  },
  productName: {
    ...typography.body,
    fontWeight: '500',
  },
  productSales: {
    ...typography.caption,
    marginTop: spacing.xs,
  },
  productRevenue: {
    ...typography.body,
    fontWeight: '700',
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.xl,
    gap: spacing.md,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.full,
    gap: spacing.sm,
  },
  actionText: {
    ...typography.body,
    color: '#FFFFFF',
    fontWeight: '600',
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
  analyticsCard: {
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
  },
  analyticsCardTitle: {
    ...typography.h3,
    fontWeight: '600',
    marginBottom: spacing.md,
  },
  analyticsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  analyticsLabel: {
    ...typography.body,
  },
  analyticsValue: {
    ...typography.body,
    fontWeight: '700',
  },
});
