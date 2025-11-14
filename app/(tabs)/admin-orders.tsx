import { borderRadius, spacing, typography } from '@/constants/theme';
import { useTheme } from '@/hooks/theme-context';
import { mockOrders } from '@/mocks/orders';
import { Order } from '@/types/product';
import { Calendar, CheckCircle, Clock, DollarSign, Package, Truck } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Alert,
  Dimensions,
  FlatList,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

const orderStats = [
  { id: '1', label: 'Total Orders', value: '156', change: '+12%', icon: Package, color: '#10B981' },
  { id: '2', label: 'Pending', value: '23', change: '+5%', icon: Clock, color: '#F59E0B' },
  { id: '3', label: 'Processing', value: '18', change: '+8%', icon: Truck, color: '#3B82F6' },
  { id: '4', label: 'Delivered', value: '115', change: '+15%', icon: CheckCircle, color: '#8B5CF6' },
];

export default function AdminOrdersScreen() {
  const { colors } = useTheme();
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'delivered': return '#10B981';
      case 'shipped': return '#3B82F6';
      case 'processing': return '#F59E0B';
      case 'pending': return '#6B7280';
      default: return colors.textSecondary;
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'delivered': return <CheckCircle size={16} color="#10B981" />;
      case 'shipped': return <Truck size={16} color="#3B82F6" />;
      case 'processing': return <Package size={16} color="#F59E0B" />;
      case 'pending': return <Clock size={16} color="#6B7280" />;
      default: return null;
    }
  };

  const filteredOrders = selectedStatus === 'all'
    ? mockOrders
    : mockOrders.filter(order => order.status === selectedStatus);

  const handleStatusChange = (orderId: string, newStatus: Order['status']) => {
    Alert.alert(
      'Update Order Status',
      `Change order ${orderId} status to ${newStatus}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Update',
          onPress: () => {
            // In a real app, this would update the order status via API
            Alert.alert('Success', `Order ${orderId} status updated to ${newStatus}`);
          }
        }
      ]
    );
  };

  const renderOrderItem = ({ item }: { item: Order }) => (
    <TouchableOpacity
      style={[styles.orderCard, { backgroundColor: colors.surface }]}
      activeOpacity={0.8}
    >
      <View style={styles.orderHeader}>
        <View style={styles.orderInfo}>
          <Text style={[styles.orderId, { color: colors.text }]}>{item.id}</Text>
          <View style={styles.statusContainer}>
            {getStatusIcon(item.status)}
            <Text style={[styles.orderStatus, { color: getStatusColor(item.status) }]}>
              {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
            </Text>
          </View>
        </View>
        <View style={styles.orderActions}>
          <TouchableOpacity
            style={[styles.statusButton, { backgroundColor: colors.primary }]}
            onPress={() => handleStatusChange(item.id, 'processing')}
          >
            <Text style={styles.statusButtonText}>Update</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.orderDetails}>
        <View style={styles.detailRow}>
          <Calendar size={16} color={colors.textSecondary} />
          <Text style={[styles.detailText, { color: colors.textSecondary }]}>
            {item.date.toLocaleDateString()}
          </Text>
        </View>
        <View style={styles.detailRow}>
          <DollarSign size={16} color={colors.textSecondary} />
          <Text style={[styles.detailText, { color: colors.text }]}>
            ${item.total.toFixed(2)}
          </Text>
        </View>
        {item.trackingNumber && (
          <View style={styles.detailRow}>
            <Truck size={16} color={colors.textSecondary} />
            <Text style={[styles.detailText, { color: colors.textSecondary }]}>
              {item.trackingNumber}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.itemsSummary}>
        <Text style={[styles.itemsText, { color: colors.textSecondary }]}>
          {item.items.length} item{item.items.length !== 1 ? 's' : ''} • Total: ${item.total.toFixed(2)}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Orders Management</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Track and manage all customer orders
          </Text>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          {orderStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <View key={stat.id} style={[styles.statCard, { backgroundColor: colors.surface }]}>
                <View style={[styles.statIcon, { backgroundColor: stat.color + '20' }]}>
                  <Icon size={24} color={stat.color} />
                </View>
                <View style={styles.statInfo}>
                  <Text style={[styles.statValue, { color: colors.text }]}>{stat.value}</Text>
                  <Text style={[styles.statLabel, { color: colors.textSecondary }]}>{stat.label}</Text>
                  <Text style={[styles.statChange, { color: stat.color }]}>{stat.change}</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Status Filter */}
        <View style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {['all', 'pending', 'processing', 'shipped', 'delivered'].map((status) => (
              <TouchableOpacity
                key={status}
                style={[
                  styles.filterButton,
                  {
                    backgroundColor: selectedStatus === status ? colors.primary : colors.surface,
                    borderColor: colors.border,
                  }
                ]}
                onPress={() => setSelectedStatus(status)}
              >
                <Text style={[
                  styles.filterButtonText,
                  { color: selectedStatus === status ? '#FFFFFF' : colors.text }
                ]}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Orders List */}
        <View style={styles.ordersSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {selectedStatus === 'all' ? 'All Orders' : selectedStatus.charAt(0).toUpperCase() + selectedStatus.slice(1) + ' Orders'}
          </Text>
          <Text style={[styles.orderCount, { color: colors.textSecondary }]}>
            {filteredOrders.length} orders
          </Text>

          <FlatList
            data={filteredOrders}
            renderItem={renderOrderItem}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
            contentContainerStyle={{ paddingBottom: spacing.xl }}
          />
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
    padding: spacing.lg,
    paddingBottom: spacing.md,
  },
  title: {
    ...typography.h1,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.body,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    minWidth: (screenWidth - spacing.md * 2 - spacing.md) / 2,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  statInfo: {
    flex: 1,
  },
  statValue: {
    ...typography.h2,
    fontWeight: '700',
  },
  statLabel: {
    ...typography.caption,
    marginTop: spacing.xs,
  },
  statChange: {
    ...typography.caption,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
  filterContainer: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  filterButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    marginRight: spacing.md,
    borderWidth: 1,
  },
  filterButtonText: {
    ...typography.body,
    fontWeight: '600',
  },
  ordersSection: {
    paddingHorizontal: spacing.md,
  },
  sectionTitle: {
    ...typography.h2,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  orderCount: {
    ...typography.caption,
    marginBottom: spacing.md,
  },
  orderCard: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  orderInfo: {
    flex: 1,
  },
  orderId: {
    ...typography.h3,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  orderStatus: {
    ...typography.body,
    fontWeight: '600',
    marginLeft: spacing.xs,
  },
  orderActions: {
    alignItems: 'flex-end',
  },
  statusButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
  },
  statusButtonText: {
    ...typography.caption,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  orderDetails: {
    marginBottom: spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  detailText: {
    ...typography.body,
    marginLeft: spacing.sm,
  },
  itemsSummary: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
    paddingTop: spacing.md,
  },
  itemsText: {
    ...typography.caption,
  },
});
