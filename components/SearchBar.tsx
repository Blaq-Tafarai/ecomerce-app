import { borderRadius, spacing, typography } from '@/constants/theme';
import { useTheme } from '@/hooks/theme-context';
import * as Haptics from 'expo-haptics';
import { Camera, Mic, Search, X } from 'lucide-react-native';
import React, { useState } from 'react';
import {
    Platform,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onVoicePress?: () => void;
  onCameraPress?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder = 'Search products...',
  onVoicePress,
  onCameraPress,
}) => {
  const { colors } = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  const handleClear = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onChangeText('');
  };

  return (
    <View 
      style={[
        styles.container, 
        { 
          backgroundColor: colors.surface,
          borderColor: isFocused ? colors.primary : colors.border,
        }
      ]}
    >
      <Search size={20} color={colors.textSecondary} />
      
      <TextInput
        style={[styles.input, { color: colors.text }]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      
      {value.length > 0 && (
        <TouchableOpacity onPress={handleClear}>
          <X size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      )}
      
      {onVoicePress && (
        <TouchableOpacity onPress={onVoicePress} style={styles.iconButton}>
          <Mic size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      )}
      
      {onCameraPress && (
        <TouchableOpacity onPress={onCameraPress} style={styles.iconButton}>
          <Camera size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    height: 48,
    borderRadius: borderRadius.full,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    ...typography.body,
    marginHorizontal: spacing.sm,
  },
  iconButton: {
    marginLeft: spacing.sm,
  },
});