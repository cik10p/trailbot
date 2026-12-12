import type { ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { CoverOverlay, Covers, coverGradient, type CoverKey } from '@/constants/theme';

type CoverSurfaceProps = {
  cover: CoverKey;
  radius: number;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
};

/**
 * A trip's gradient background with two soft decorative circles. Shared by the
 * featured card, trip thumbnails and the details header so every destination
 * looks like part of the same family.
 */
export function CoverSurface({ cover, radius, style, children }: CoverSurfaceProps) {
  return (
    <View
      style={[
        {
          borderRadius: radius,
          borderCurve: 'continuous',
          // Solid fallback color underneath the gradient.
          backgroundColor: Covers[cover].from,
          experimental_backgroundImage: coverGradient(cover),
          overflow: 'hidden',
        },
        style,
      ]}>
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: '-30%',
          right: '-18%',
          width: '70%',
          aspectRatio: 1,
          borderRadius: 9999,
          backgroundColor: CoverOverlay.glow,
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          bottom: '-45%',
          left: '-12%',
          width: '55%',
          aspectRatio: 1,
          borderRadius: 9999,
          backgroundColor: CoverOverlay.glow,
        }}
      />
      {children}
    </View>
  );
}
