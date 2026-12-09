import { View } from 'react-native';

import { Radius } from '@/constants/theme';

type ProgressBarProps = {
  /** 0 to 1 */
  progress: number;
  trackColor: string;
  fillColor: string;
  height?: number;
};

export function ProgressBar({ progress, trackColor, fillColor, height = 6 }: ProgressBarProps) {
  const clamped = Math.min(1, Math.max(0, progress));
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
      style={{ height, borderRadius: Radius.full, backgroundColor: trackColor, overflow: 'hidden' }}>
      <View style={{ width: `${clamped * 100}%`, height: '100%', borderRadius: Radius.full, backgroundColor: fillColor }} />
    </View>
  );
}
