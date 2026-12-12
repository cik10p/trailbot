import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Icon, type IconName } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type EmptyStateProps = {
  icon: IconName;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  /** Extra content under the message, e.g. suggestion chips. */
  children?: ReactNode;
  /** Smaller layout for use inside a card or list. */
  compact?: boolean;
};

export function EmptyState({ icon, title, message, actionLabel, onAction, children, compact }: EmptyStateProps) {
  const theme = useTheme();
  const badge = compact ? 48 : 72;

  return (
    <View
      style={{
        alignItems: 'center',
        gap: Spacing.sm,
        paddingVertical: compact ? Spacing.lg : Spacing.xxl,
        paddingHorizontal: Spacing.lg,
      }}>
      {/* Soft halo around the icon */}
      <View
        style={{
          width: badge + Spacing.lg,
          height: badge + Spacing.lg,
          borderRadius: Radius.full,
          backgroundColor: theme.primarySoft,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: Spacing.sm,
          opacity: 0.6,
        }}>
        <View
          style={{
            width: badge,
            height: badge,
            borderRadius: Radius.full,
            backgroundColor: theme.primarySoft,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Icon name={icon} size={compact ? 22 : 30} color={theme.primary} />
        </View>
      </View>
      <ThemedText variant={compact ? 'bodyStrong' : 'title'} style={{ textAlign: 'center' }}>
        {title}
      </ThemedText>
      <ThemedText variant="body" color="textSecondary" style={{ textAlign: 'center', maxWidth: 320 }}>
        {message}
      </ThemedText>
      {children}
      {actionLabel && onAction ? (
        <Button title={actionLabel} onPress={onAction} icon="plus" style={{ marginTop: Spacing.md, alignSelf: 'stretch' }} />
      ) : null}
    </View>
  );
}
