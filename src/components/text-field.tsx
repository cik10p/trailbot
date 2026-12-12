import { useState, type Ref } from 'react';
import { TextInput, View, type TextInputInstance, type TextInputProps } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing, Type } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type TextFieldProps = TextInputProps & {
  /** Visible label above the input. Also used as the accessibility label. */
  label?: string;
  error?: string;
  ref?: Ref<TextInputInstance>;
};

/** Shared input: label, focus ring, error text. Used by every form in the app. */
export function TextField({ label, error, style, ref, onFocus, onBlur, ...props }: TextFieldProps) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);

  const borderColor = error ? theme.danger : focused ? theme.primary : theme.border;

  return (
    <View style={{ gap: Spacing.sm }}>
      {label ? (
        <ThemedText variant="caption" color="textSecondary">
          {label}
        </ThemedText>
      ) : null}
      <TextInput
        ref={ref}
        accessibilityLabel={label ?? props.placeholder}
        placeholderTextColor={theme.textTertiary}
        selectionColor={theme.primary}
        cursorColor={theme.primary}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        style={[
          Type.body,
          {
            color: theme.text,
            backgroundColor: theme.surface,
            borderRadius: Radius.md,
            borderCurve: 'continuous',
            borderWidth: 1.5,
            borderColor,
            paddingHorizontal: Spacing.md,
            minHeight: 52,
          },
          style,
        ]}
        {...props}
      />
      {error ? (
        <ThemedText variant="subhead" color="danger" selectable accessibilityLiveRegion="polite">
          {error}
        </ThemedText>
      ) : null}
    </View>
  );
}
