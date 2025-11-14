import { borderRadius, spacing, typography } from '@/constants/theme';
import { useAuth } from '@/hooks/auth-context';
import { useTheme } from '@/hooks/theme-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Lock, ShoppingBag, User } from 'lucide-react-native';
import React from 'react';
import {
  Alert,
  Dimensions,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

export default function LoginScreen() {
  const { colors } = useTheme();
  const { login } = useAuth();

  const handleLogin = (userType: 'customer' | 'admin') => {
    login(userType);
    Alert.alert('Success', `Logged in as ${userType}!`);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={[colors.primary, colors.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerGradient}
      >
        <View style={styles.headerContent}>
          <Lock size={60} color="#FFFFFF" />
          <Text style={styles.welcomeTitle}>Welcome Back</Text>
          <Text style={styles.welcomeSubtitle}>Choose your account type to continue</Text>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
      >
        <View style={styles.loginOptions}>
          <TouchableOpacity
            style={[styles.loginCard, { backgroundColor: colors.surface }]}
            onPress={() => handleLogin('customer')}
            activeOpacity={0.8}
          >
            <View style={[styles.iconContainer, { backgroundColor: colors.primary + '20' }]}>
              <ShoppingBag size={32} color={colors.primary} />
            </View>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Customer</Text>
            <Text style={[styles.cardSubtitle, { color: colors.textSecondary }]}>
              Browse and shop amazing products
            </Text>
            <View style={[styles.loginButton, { backgroundColor: colors.primary }]}>
              <Text style={styles.loginButtonText}>Login as Customer</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.loginCard, { backgroundColor: colors.surface }]}
            onPress={() => handleLogin('admin')}
            activeOpacity={0.8}
          >
            <View style={[styles.iconContainer, { backgroundColor: colors.secondary + '20' }]}>
              <User size={32} color={colors.secondary} />
            </View>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Admin</Text>
            <Text style={[styles.cardSubtitle, { color: colors.textSecondary }]}>
              Manage products and view analytics
            </Text>
            <View style={[styles.loginButton, { backgroundColor: colors.secondary }]}>
              <Text style={styles.loginButtonText}>Login as Admin</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.textSecondary }]}>
            Select your role to access the app
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerGradient: {
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl * 2,
  },
  headerContent: {
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  welcomeTitle: {
    ...typography.h1,
    color: '#FFFFFF',
    fontWeight: '700',
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  welcomeSubtitle: {
    ...typography.body,
    color: '#FFFFFF',
    opacity: 0.9,
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
  },
  loginOptions: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.lg,
  },
  loginCard: {
    width: screenWidth - spacing.lg * 2,
    padding: spacing.xl,
    borderRadius: borderRadius.xl,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  cardTitle: {
    ...typography.h2,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  cardSubtitle: {
    ...typography.body,
    textAlign: 'center',
    marginBottom: spacing.lg,
    lineHeight: 20,
  },
  loginButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    marginTop: spacing.md,
  },
  loginButtonText: {
    ...typography.body,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    paddingBottom: spacing.xl,
  },
  footerText: {
    ...typography.caption,
    textAlign: 'center',
  },
});
