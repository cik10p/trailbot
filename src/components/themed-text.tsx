import { Text, type TextProps } from 'react-native';

import { Type, type ThemeColors, type TypeVariant } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ThemedTextProps = TextProps & {
  variant?: TypeVariant;
  /** Theme color token. Defaults to `text`. */
  color?: keyof ThemeColors;
};

export function ThemedText({ variant = 'body', color = 'text', style, ...props }: ThemedTextProps) {
  const theme = useTheme();
  return (
    <Text
      style={[Type[variant], variant === 'caption' && { textTransform: 'uppercase' }, { color: theme[color] }, style]}
      {...props}
    />
  );
}
