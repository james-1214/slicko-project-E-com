import { ImageSquare } from 'phosphor-react-native';
import { useState } from 'react';
import { Image, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { useTheme } from '../../theme/theme';

type Props = { uri?: string | null; style?: StyleProp<ViewStyle>; label?: string };

/** Remote image with fade-in and a neutral fallback on failure / missing URL. */
export function SafeImage({ uri, style, label }: Props) {
  const { colors } = useTheme();
  const [failed, setFailed] = useState(false);
  const o = useSharedValue(0);
  const anim = useAnimatedStyle(() => ({ opacity: o.value }));

  return (
    <View style={[{ backgroundColor: colors.surfaceMuted, overflow: 'hidden' }, style]}>
      {!uri || failed ? (
        <View style={styles.fallback} accessibilityLabel={label ? `${label} (image unavailable)` : 'Image unavailable'}>
          <ImageSquare size={28} color={colors.textMuted} weight="light" />
        </View>
      ) : (
        <Animated.View style={[StyleSheet.absoluteFill, anim]}>
          <Image
            source={{ uri }}
            style={StyleSheet.absoluteFill}
            resizeMode="cover"
            accessibilityLabel={label}
            onLoad={() => (o.value = withTiming(1, { duration: 280 }))}
            onError={() => setFailed(true)}
          />
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({ fallback: { flex: 1, alignItems: 'center', justifyContent: 'center' } });
