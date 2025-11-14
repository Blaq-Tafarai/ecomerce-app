import { borderRadius, spacing, typography } from '@/constants/theme';
import { useCart } from '@/hooks/cart-context';
import { useTheme } from '@/hooks/theme-context';
import * as Haptics from 'expo-haptics';
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react-native';
import React from 'react';
import {
    Alert,
    Image,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function BagScreen() {
  const { colors } = useTheme();
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();

  const handleQuantityChange = async (productId: string, delta: number) => {
    if (Platform.OS !== 'web') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    const item = items.find(i => i.product.id === productId);
    if (item) {
      await updateQuantity(productId, item.quantity + delta);
    }
  };

  const handleRemove = (productId: string, productName: string) => {
    Alert.alert(
      'Remove Item',
      `Are you sure you want to remove ${productName} from your bag?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          style: 'destructive',
          onPress: () => removeFromCart(productId)
        },
      ]
    );
  };

  const handleCheckout = () => {
    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    Alert.alert(
      'Checkout',
      `Your total is $${total.toFixed(2)}. Proceed to checkout?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Checkout', 
          onPress: () => {
            clearCart();
            Alert.alert('Success', 'Order placed successfully!');
          }
        },
      ]
    );
  };

  if (items.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.emptyContainer}>
          <ShoppingBag size={80} color={colors.textSecondary} />
          <Text style={[styles.emptyTitle, { color: colors.text }]}>
            Your bag is empty
          </Text>
          <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
            Add items to get started
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>
            Shopping Bag
          </Text>
          <TouchableOpacity onPress={() => clearCart()}>
            <Text style={[styles.clearText, { color: colors.error }]}>
              Clear All
            </Text>
          </TouchableOpacity>
        </View>

        {items.map((item) => (
          <View 
            key={item.product.id} 
            style={[styles.itemCard, { backgroundColor: colors.surface }]}
          >
            <Image 
              source={{ uri: item.product.images[0] }} 
              style={styles.itemImage}
            />
            
            <View style={styles.itemDetails}>
              <Text style={[styles.itemBrand, { color: colors.textSecondary }]}>
                {item.product.brand}
              </Text>
              <Text style={[styles.itemName, { color: colors.text }]} numberOfLines={2}>
                {item.product.name}
              </Text>
              <Text style={[styles.itemPrice, { color: colors.primary }]}>
                ${item.product.price}
              </Text>
              
              <View style={styles.quantityContainer}>
                <TouchableOpacity 
                  style={[styles.quantityButton, { backgroundColor: colors.background }]}
                  onPress={() => handleQuantityChange(item.product.id, -1)}
                >
                  <Minus size={16} color={colors.text} />
                </TouchableOpacity>
                
                <Text style={[styles.quantity, { color: colors.text }]}>
                  {item.quantity}
                </Text>
                
                <TouchableOpacity 
                  style={[styles.quantityButton, { backgroundColor: colors.background }]}
                  onPress={() => handleQuantityChange(item.product.id, 1)}
                >
                  <Plus size={16} color={colors.text} />
                </TouchableOpacity>
              </View>
            </View>
            
            <TouchableOpacity 
              style={styles.removeButton}
              onPress={() => handleRemove(item.product.id, item.product.name)}
            >
              <Trash2 size={20} color={colors.error} />
            </TouchableOpacity>
          </View>
        ))}

        <View style={[styles.summaryCard, { backgroundColor: colors.surface }]}>
          <Text style={[styles.summaryTitle, { color: colors.text }]}>
            Order Summary
          </Text>
          
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>
              Subtotal
            </Text>
            <Text style={[styles.summaryValue, { color: colors.text }]}>
              ${total.toFixed(2)}
            </Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>
              Shipping
            </Text>
            <Text style={[styles.summaryValue, { color: colors.text }]}>
              Free
            </Text>
          </View>
          
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          
          <View style={styles.summaryRow}>
            <Text style={[styles.totalLabel, { color: colors.text }]}>
              Total
            </Text>
            <Text style={[styles.totalValue, { color: colors.primary }]}>
              ${total.toFixed(2)}
            </Text>
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.checkoutButton, { backgroundColor: colors.primary }]}
          onPress={handleCheckout}
        >
          <Text style={styles.checkoutText}>Proceed to Checkout</Text>
        </TouchableOpacity>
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
  title: {
    ...typography.h2,
    fontWeight: '700',
  },
  clearText: {
    ...typography.body,
    fontWeight: '500',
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
  },
  emptySubtitle: {
    ...typography.body,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  itemCard: {
    flexDirection: 'row',
    padding: spacing.md,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.md,
  },
  itemDetails: {
    flex: 1,
    marginLeft: spacing.md,
  },
  itemBrand: {
    ...typography.small,
    textTransform: 'uppercase',
  },
  itemName: {
    ...typography.body,
    fontWeight: '500',
    marginTop: spacing.xs,
  },
  itemPrice: {
    ...typography.h3,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantity: {
    ...typography.body,
    fontWeight: '600',
    marginHorizontal: spacing.md,
  },
  removeButton: {
    padding: spacing.sm,
  },
  summaryCard: {
    padding: spacing.lg,
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    borderRadius: borderRadius.lg,
  },
  summaryTitle: {
    ...typography.h3,
    fontWeight: '600',
    marginBottom: spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  summaryLabel: {
    ...typography.body,
  },
  summaryValue: {
    ...typography.body,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    marginVertical: spacing.md,
  },
  totalLabel: {
    ...typography.h3,
    fontWeight: '600',
  },
  totalValue: {
    ...typography.h3,
    fontWeight: '700',
  },
  checkoutButton: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    alignItems: 'center',
  },
  checkoutText: {
    ...typography.body,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});