import { Pressable, View } from 'react-native';

import { Icon } from '@/components/icon';
import { COVER_KEYS, Covers, Radius, Spacing, coverGradient, onCover, type CoverKey } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type CoverPickerProps = {
  value: CoverKey;
  onChange: (key: CoverKey) => void;
};

export function CoverPicker({ value, onChange }: CoverPickerProps) {
  const theme = useTheme();
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md - Spacing.xs }}>
      {COVER_KEYS.map((key) => {
        const selected = key === value;
        return (
          <Pressable
            key={key}
            accessibilityRole="radio"
            accessibilityLabel={`${key} cover`}
            accessibilityState={{ selected }}
            onPress={() => onChange(key)}
            style={{
              width: 52,
              height: 52,
              borderRadius: Radius.full,
              borderWidth: 3,
              borderColor: selected ? theme.text : 'transparent',
              padding: 3,
            }}>
            <View
              style={{
                flex: 1,
                borderRadius: Radius.full,
                backgroundColor: Covers[key].from,
                experimental_backgroundImage: coverGradient(key),
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              {selected ? <Icon name="check" size={16} color={onCover} /> : null}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}
