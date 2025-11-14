import { borderRadius, spacing, typography } from '@/constants/theme';
import { useAuth } from '@/hooks/auth-context';
import { useTheme } from '@/hooks/theme-context';
import { mockOrders } from '@/mocks/orders';
import { Order } from '@/types/product';
import { Package } from 'lucide-react-native';
import React from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const getStatusColor = (status: Order['status']) => {
  switch (status) {
    case 'delivered':
      return '#10B981'; // green
    case 'shipped':
      return '#3B82F6'; // blue
    case 'processing':
      return '#F59E0B'; // yellow
    case 'pending':
      return '#EF4444'; // red
    default:
      return '#6B7280'; // gray
  }
};

const getStatusText = (status: Order['status']) => {
  switch (status) {
    case 'delivered':
      return 'Delivered';
    case 'shipped':
      return 'Shipped';
    case 'processing':
      return 'Processing';
    case 'pending':
      return 'Pending';
    default:
      return status;
  }
};

export default function OrdersScreen() {
  const { colors } = useTheme();
  const { userType } = useAuth();

  // Filter orders based on user type (in a real app, this would be user-specific)
  const orders = userType === 'admin' ? mockOrders : mockOrders.slice(0, 3);

  const renderOrderItem = ({ item }: { item: Order }) => (
    <TouchableOpacity
      style={[styles.orderCard, { backgroundColor: colors.background }]}
      
    >
      <View style={styles.orderHeader}>
        <View style={styles.orderInfo}>
          <Text style={[styles.orderId, { color: colors.text }]}>Order #{item.id}</Text>
          <Text style={[styles.orderDate, { color: colors.textSecondary }]}>
            {item.date.toLocaleDateString()}
          </Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '33' }]}>
          <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
            {getStatusText(item.status)}
          </Text>
        </View>
      </View>

      <View style={styles.orderDetails}>
        <Text style={[styles.itemCount, { color: colors.textSecondary }]}>
          {item.items.length} item{item.items.length > 1 ? 's' : ''}
        </Text>
        <Text style={[styles.orderTotal, { color: colors.primary }]}>
          ${item.total.toFixed(2)}
        </Text>
      </View>

      {item.trackingNumber && (
        <Text style={[styles.trackingNumber, { color: colors.textSecondary }]}>
          Tracking: {item.trackingNumber}
        </Text>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          My Orders ({orders.length})
        </Text>
      </View>

      {orders.length > 0 ? (
        <FlatList
          data={orders}
          renderItem={renderOrderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Package size={64} color={colors.textSecondary} />
          <Text style={[styles.emptyTitle, { color: colors.text }]}>
            No orders yet
          </Text>
          <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
            Your orders will appear here once you make a purchase
          </Text>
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
  },
  title: {
    ...typography.h2,
    fontWeight: '700',
  },
  listContainer: {
    padding: spacing.lg,
  },
  orderCard: {
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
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
  orderDate: {
    ...typography.caption,
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  statusText: {
    ...typography.caption,
    fontWeight: '600',
  },
  orderDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  itemCount: {
    ...typography.body,
  },
  orderTotal: {
    ...typography.h3,
    fontWeight: '700',
  },
  trackingNumber: {
    ...typography.caption,
    marginBottom: spacing.sm,
  },
  chevron: {
    position: 'absolute',
    right: spacing.lg,
    top: '50%',
    transform: [{ translateY: -10 }],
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
  },
});
