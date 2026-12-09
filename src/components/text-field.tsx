import { TextInput, View, type TextInputProps } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing, Type } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type TextFieldProps = TextInputProps & {
  label: string;
  error?: string;
};

export function TextField({ label, error, style, ...props }: TextFieldProps) {
  const theme = useTheme();
  return (
    <View style={{ gap: Spacing.sm }}>
      <ThemedText variant="caption" color="textSecondary">
        {label}
      </ThemedText>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={theme.textTertiary}
        selectionColor={theme.primary}
        style={[
          Type.body,
          {
            color: theme.text,
            backgroundColor: theme.surface,
            borderRadius: Radius.md,
            borderCurve: 'continuous',
            borderWidth: 1.5,
            borderColor: error ? theme.danger : theme.border,
            paddingHorizontal: Spacing.md,
            minHeight: 52,
          },
          style,
        ]}
        {...props}
      />
      {error ? (
        <ThemedText variant="subhead" color="danger" selectable>
          {error}
        </ThemedText>
      ) : null}
    </View>
  );
}
