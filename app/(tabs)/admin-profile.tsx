import { borderRadius, spacing, typography } from '@/constants/theme';
import { useAuth } from '@/hooks/auth-context';
import { useTheme } from '@/hooks/theme-context';
import { router } from 'expo-router';
import {
  Bell,
  ChevronRight,
  CreditCard,
  HelpCircle,
  LogOut,
  MapPin,
  Package,
  Settings,
  Shield,
  User
} from 'lucide-react-native';
import React from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const adminMenuItems = [
  { id: '1', title: 'Account Settings', icon: User, badge: null },
  { id: '2', title: 'Order Management', icon: Package, badge: '5' },
  { id: '3', title: 'Payment Settings', icon: CreditCard, badge: null },
  { id: '4', title: 'Business Address', icon: MapPin, badge: null },
  { id: '5', title: 'Notifications', icon: Bell, badge: '2' },
  { id: '6', title: 'Security & Privacy', icon: Shield, badge: null },
  { id: '7', title: 'System Settings', icon: Settings, badge: null },
  { id: '8', title: 'Help & Support', icon: HelpCircle, badge: null },
];

export default function AdminProfileScreen() {
  const { colors } = useTheme();
  const { logout } = useAuth();
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [emailAlerts, setEmailAlerts] = React.useState(true);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>
            Admin Profile
          </Text>
        </View>

        {/* Profile Card */}
        <View style={[styles.profileCard, { backgroundColor: colors.surface }]}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400' }}
            style={styles.avatar}
          />
          <View style={styles.profileInfo}>
            <Text style={[styles.userName, { color: colors.text }]}>
              Admin User
            </Text>
            <Text style={[styles.userEmail, { color: colors.textSecondary }]}>
              admin@store.com
            </Text>
            <View style={styles.roleBadge}>
              <Text style={styles.roleText}>Administrator</Text>
            </View>
            <TouchableOpacity style={[styles.editButton, { borderColor: colors.primary }]}>
              <Text style={[styles.editButtonText, { color: colors.primary }]}>
                Edit Profile
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Admin Stats */}
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <Text style={[styles.statValue, { color: colors.primary }]}>156</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Total Orders</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <Text style={[styles.statValue, { color: colors.primary }]}>$45.6K</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Revenue</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <Text style={[styles.statValue, { color: colors.primary }]}>2,341</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Customers</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={[styles.quickActionButton, { backgroundColor: colors.primary }]}
            onPress={() => router.push('/(tabs)/admin-orders')}
          >
            <Package size={20} color="#FFFFFF" />
            <Text style={styles.quickActionText}>View Orders</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.quickActionButton, { backgroundColor: '#10B981' }]}
            onPress={() => router.push('/(tabs)/admin-products')}
          >
            <Package size={20} color="#FFFFFF" />
            <Text style={styles.quickActionText}>Manage Products</Text>
          </TouchableOpacity>
        </View>

        {/* Menu Items */}
        <View style={[styles.menuContainer, { backgroundColor: colors.surface }]}>
          {adminMenuItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.menuItem,
                  index < adminMenuItems.length - 1 && { borderBottomColor: colors.border }
                ]}
              >
                <View style={styles.menuItemLeft}>
                  <Icon size={20} color={colors.textSecondary} />
                  <Text style={[styles.menuItemText, { color: colors.text }]}>
                    {item.title}
                  </Text>
                </View>
                <View style={styles.menuItemRight}>
                  {item.badge && (
                    <View style={[styles.badge, { backgroundColor: colors.error }]}>
                      <Text style={styles.badgeText}>{item.badge}</Text>
                    </View>
                  )}
                  <ChevronRight size={20} color={colors.textSecondary} />
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Settings */}
        <View style={[styles.settingsContainer, { backgroundColor: colors.surface }]}>
          <View style={styles.settingItem}>
            <Text style={[styles.settingLabel, { color: colors.text }]}>
              Push Notifications
            </Text>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: colors.border, true: colors.primary }}
            />
          </View>
          <View style={styles.settingItem}>
            <Text style={[styles.settingLabel, { color: colors.text }]}>
              Email Alerts
            </Text>
            <Switch
              value={emailAlerts}
              onValueChange={setEmailAlerts}
              trackColor={{ false: colors.border, true: colors.primary }}
            />
          </View>
        </View>

        {/* Business Info */}
        <View style={[styles.businessInfo, { backgroundColor: colors.surface }]}>
          <Text style={[styles.businessTitle, { color: colors.text }]}>
            Business Information
          </Text>
          <View style={styles.businessDetail}>
            <Text style={[styles.businessLabel, { color: colors.textSecondary }]}>
              Store Name:
            </Text>
            <Text style={[styles.businessValue, { color: colors.text }]}>
              Premium E-Commerce Store
            </Text>
          </View>
          <View style={styles.businessDetail}>
            <Text style={[styles.businessLabel, { color: colors.textSecondary }]}>
              Business ID:
            </Text>
            <Text style={[styles.businessValue, { color: colors.text }]}>
              BUS-2024-001
            </Text>
          </View>
          <View style={styles.businessDetail}>
            <Text style={[styles.businessLabel, { color: colors.textSecondary }]}>
              Account Status:
            </Text>
            <View style={[styles.statusBadge, { backgroundColor: '#10B981' }]}>
              <Text style={styles.statusText}>Active</Text>
            </View>
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={[styles.logoutButton, { backgroundColor: colors.surface }]}
          onPress={logout}
        >
          <LogOut size={20} color={colors.error} />
          <Text style={[styles.logoutText, { color: colors.error }]}>
            Log Out
          </Text>
        </TouchableOpacity>

        {/* Version */}
        <Text style={[styles.version, { color: colors.textSecondary }]}>
          Admin Panel v1.0.0
        </Text>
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
    paddingVertical: spacing.md,
  },
  title: {
    ...typography.h2,
    fontWeight: '700',
  },
  profileCard: {
    flexDirection: 'row',
    padding: spacing.lg,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  profileInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  userName: {
    ...typography.h3,
    fontWeight: '600',
  },
  userEmail: {
    ...typography.caption,
    marginTop: spacing.xs,
  },
  roleBadge: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
  },
  roleText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  editButton: {
    marginTop: spacing.sm,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },
  editButtonText: {
    ...typography.caption,
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  statCard: {
    flex: 1,
    padding: spacing.md,
    marginHorizontal: spacing.xs,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  statValue: {
    ...typography.h2,
    fontWeight: '700',
  },
  statLabel: {
    ...typography.caption,
    marginTop: spacing.xs,
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  quickActionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    gap: spacing.sm,
  },
  quickActionText: {
    ...typography.body,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  menuContainer: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemText: {
    ...typography.body,
    marginLeft: spacing.md,
  },
  menuItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
    marginRight: spacing.sm,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  settingsContainer: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  settingLabel: {
    ...typography.body,
  },
  businessInfo: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
  },
  businessTitle: {
    ...typography.h3,
    fontWeight: '600',
    marginBottom: spacing.md,
  },
  businessDetail: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  businessLabel: {
    ...typography.body,
  },
  businessValue: {
    ...typography.body,
    fontWeight: '500',
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  logoutButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
  },
  logoutText: {
    ...typography.body,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
  version: {
    ...typography.small,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
});
