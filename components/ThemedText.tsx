import { useTheme } from '@/hooks/theme-context';
import { Text, type TextProps } from 'react-native';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link';
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...rest
}: ThemedTextProps) {
  const { colors } = useTheme();

  const color = lightColor || darkColor || colors.text;

  return (
    <Text
      style={[
        { color },
        type === 'default' ? { fontSize: 16 } : undefined,
        type === 'title' ? { fontSize: 32, fontWeight: 'bold' } : undefined,
        type === 'defaultSemiBold' ? { fontSize: 16, fontWeight: '600' } : undefined,
        type === 'subtitle' ? { fontSize: 20, fontWeight: 'bold' } : undefined,
        type === 'link' ? { fontSize: 16, color: colors.primary } : undefined,
        style,
      ]}
      {...rest}
    />
  );
}
