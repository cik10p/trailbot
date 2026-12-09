import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolView } from 'expo-symbols';

/**
 * One icon vocabulary, two platform sources: SF Symbols on iOS, Material icons
 * everywhere else. Add a row here instead of using raw icon names in screens.
 */
const ICONS = {
  plus: { sf: 'plus', md: 'add' },
  close: { sf: 'xmark', md: 'close' },
  back: { sf: 'chevron.left', md: 'arrow-back' },
  chevron: { sf: 'chevron.right', md: 'chevron-right' },
  calendar: { sf: 'calendar', md: 'event' },
  location: { sf: 'mappin.and.ellipse', md: 'place' },
  clock: { sf: 'clock', md: 'schedule' },
  check: { sf: 'checkmark', md: 'check' },
  trash: { sf: 'trash', md: 'delete-outline' },
  compass: { sf: 'safari', md: 'explore' },
  list: { sf: 'checklist', md: 'checklist' },
  airplane: { sf: 'airplane', md: 'flight' },
} as const;

export type IconName = keyof typeof ICONS;

type IconProps = {
  name: IconName;
  size?: number;
  color: string;
};

export function Icon({ name, size = 20, color }: IconProps) {
  const { sf, md } = ICONS[name];
  if (process.env.EXPO_OS === 'ios') {
    return <SymbolView name={sf} size={size} tintColor={color} resizeMode="scaleAspectFit" weight="semibold" />;
  }
  return <MaterialIcons name={md} size={size} color={color} />;
}
