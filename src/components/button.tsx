import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native';

import { Icon, type IconName } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { Radius, Shadows, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ButtonProps = {
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'destructive';
  size?: 'md' | 'lg';
  icon?: IconName;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

const HEIGHT = { md: 48, lg: 56 } as const;

export function Button({ title, onPress, variant = 'primary', size = 'lg', icon, disabled, style }: ButtonProps) {
  const theme = useTheme();

  const palette = {
    primary: { background: theme.primary, foreground: theme.primaryContrast },
    secondary: { background: theme.primarySoft, foreground: theme.primary },
    destructive: { background: theme.dangerSoft, foreground: theme.danger },
  }[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      android_ripple={{ color: `${palette.foreground}33` }}
      style={({ pressed }) => [
        {
          backgroundColor: palette.background,
          borderRadius: Radius.md,
          borderCurve: 'continuous',
          minHeight: HEIGHT[size],
          paddingHorizontal: Spacing.lg,
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          boxShadow: variant === 'primary' && !disabled ? Shadows.card : undefined,
          opacity: disabled ? 0.4 : pressed ? 0.85 : 1,
          transform: [{ scale: pressed && !disabled ? 0.98 : 1 }],
        },
        style,
      ]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
        {icon ? <Icon name={icon} size={18} color={palette.foreground} /> : null}
        <ThemedText variant="bodyStrong" style={{ color: palette.foreground }}>
          {title}
        </ThemedText>
      </View>
    </Pressable>
  );
}
