import { DateTimePicker } from '@expo/ui/community/datetime-picker';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { formatDate } from '@/utils/dates';

type DateFieldProps = {
  label: string;
  value: Date;
  onChange: (date: Date) => void;
  minimumDate?: Date;
};

/**
 * Labelled date row. iOS shows the native compact picker inline; Android shows
 * the Material date dialog when the row is tapped.
 */
export function DateField({ label, value, onChange, minimumDate }: DateFieldProps) {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const isIOS = process.env.EXPO_OS === 'ios';

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: Spacing.md,
        minHeight: 56,
        paddingHorizontal: Spacing.md,
        backgroundColor: theme.surface,
        borderRadius: Radius.md,
        borderCurve: 'continuous',
        // Same border as TextField so form rows look like one family.
        borderWidth: 1.5,
        borderColor: theme.border,
      }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.smd }}>
        <Icon name="calendar" size={18} color={theme.primary} />
        <ThemedText variant="bodyStrong">{label}</ThemedText>
      </View>

      {isIOS ? (
        <DateTimePicker
          value={value}
          mode="date"
          display="compact"
          minimumDate={minimumDate}
          accentColor={theme.primary}
          onValueChange={(_, date) => onChange(date)}
        />
      ) : (
        <>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${label}: ${formatDate(value, true)}. Change date`}
            onPress={() => setOpen(true)}
            style={({ pressed }) => ({
              backgroundColor: theme.primarySoft,
              borderRadius: Radius.sm,
              paddingHorizontal: Spacing.smd,
              paddingVertical: Spacing.sm,
              opacity: pressed ? 0.7 : 1,
            })}>
            <ThemedText variant="subhead" color="primary">
              {formatDate(value, true)}
            </ThemedText>
          </Pressable>
          {open ? (
            <DateTimePicker
              value={value}
              mode="date"
              minimumDate={minimumDate}
              accentColor={theme.primary}
              onValueChange={(_, date) => {
                setOpen(false);
                onChange(date);
              }}
              onDismiss={() => setOpen(false)}
            />
          ) : null}
        </>
      )}
    </View>
  );
}
