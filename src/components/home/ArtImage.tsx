import { LinearGradient } from 'expo-linear-gradient';
import type { Icon } from 'phosphor-react-native';
import { Sparkle } from 'phosphor-react-native';
import { memo, useState } from 'react';
import { Image, ImageSourcePropType, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { IMG } from '../../data/images';
import { brand } from '../../theme/colors';

export type ImageRef = { imageUrl?: string | null; imageKey?: string };

export const resolveImage = ({ imageUrl, imageKey }: ImageRef): ImageSourcePropType | undefined =>
  imageUrl ? { uri: imageUrl } : imageKey ? IMG[imageKey] : undefined;

type Props = { image?: ImageRef; style?: StyleProp<ViewStyle>; label?: string; icon?: Icon; iconSize?: number };

/**
 * Photo with fade-in. When there is no photo yet (or it fails) it shows a
 * deliberate brand-tinted tile — never a broken-image box. Always fills `style`
 * with resizeMode cover (no stretching).
 */
export const ArtImage = memo(function ArtImage({ image, style, label, icon: IconCmp = Sparkle, iconSize = 30 }: Props) {
  const source = image ? resolveImage(image) : undefined;
  const [failed, setFailed] = useState(false);
  const o = useSharedValue(0);
  const fade = useAnimatedStyle(() => ({ opacity: o.value }));
  const showPhoto = !!source && !failed;

  return (
    <View style={[{ overflow: 'hidden' }, style]} accessibilityLabel={label} accessibilityRole="image">
      <LinearGradient
        colors={[brand.gradientPink + '38', brand.purple + '2E', brand.orange + '2A']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.center}
      >
        {!showPhoto ? <IconCmp size={iconSize} weight="duotone" color={brand.pink} style={{ opacity: 0.55 }} /> : null}
      </LinearGradient>
      {showPhoto ? (
        <Animated.View style={[StyleSheet.absoluteFill, fade]}>
          <Image
            source={source!}
            resizeMode="cover"
            style={StyleSheet.absoluteFill}
            onLoad={() => (o.value = withTiming(1, { duration: 260 }))}
            onError={() => setFailed(true)}
          />
        </Animated.View>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({ center: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' } });
