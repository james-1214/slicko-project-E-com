import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Bell, Sparkle, User } from 'phosphor-react-native';
import { useEffect } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { brandGradient, brandGradientLocations } from '../../theme/colors';
import { GUTTER } from '../../theme/spacing';
import { useTheme } from '../../theme/theme';
import { Logo } from '../common/Logo';
import { PressableScale } from '../common/PressableScale';

const serif = Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, serif' });

function Twinkle({ size, delay, style }: { size: number; delay: number; style: object }) {
  const { colors } = useTheme();
  const reduced = useReducedMotion();
  const o = useSharedValue(reduced ? 1 : 0.2);
  useEffect(() => {
    if (reduced) return;
    o.value = withDelay(delay, withRepeat(withSequence(withTiming(1, { duration: 700 }), withTiming(0.2, { duration: 900 })), -1));
  }, [reduced, delay, o]);
  const a = useAnimatedStyle(() => ({ opacity: o.value, transform: [{ scale: 0.7 + o.value * 0.5 }] }));
  return (
    <Animated.View style={[styles.sparkle, style, a]} pointerEvents="none">
      <Sparkle size={size} weight="fill" color={colors.highlight} />
    </Animated.View>
  );
}

export function ExploreHeader() {
  const { colors, typography } = useTheme();
  const { top } = useSafeAreaInsets();
  return (
    <View style={{ paddingTop: top + 6, paddingHorizontal: GUTTER }}>
      <View style={styles.row}>
        <Logo width={128} transparent />
        <View style={styles.right}>
          <PressableScale onPress={() => router.push('/notifications')} accessibilityRole="button" accessibilityLabel="Notifications" hitSlop={6} style={styles.icon}>
            <Bell size={28} color={colors.textPrimary} />
          </PressableScale>
          <PressableScale onPress={() => router.navigate('/profile')} accessibilityRole="button" accessibilityLabel="Your profile">
            <LinearGradient colors={brandGradient} locations={brandGradientLocations} start={{ x: 0, y: 1 }} end={{ x: 1, y: 0 }} style={styles.ring}>
              <View style={[styles.avatar, { backgroundColor: colors.surface }]}>
                <User size={20} weight="bold" color={colors.accent} />
              </View>
            </LinearGradient>
          </PressableScale>
        </View>
      </View>
      <View style={styles.titleRow}>
        <Text accessibilityRole="header" style={[styles.title, { color: colors.textPrimary, fontFamily: serif }]}>Explore</Text>
        <View style={{ width: 34, height: 34 }}>
          <Twinkle size={20} delay={0} style={{ top: 0, left: 4 }} />
          <Twinkle size={13} delay={350} style={{ top: 14, left: 20 }} />
          <Twinkle size={10} delay={700} style={{ top: 2, left: 24 }} />
        </View>
      </View>
      <Text style={[typography.body, { color: colors.textSecondary, marginTop: 2 }]}>Discover styles, trends & get inspired</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  right: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  icon: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  ring: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 37, height: 37, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 2, marginTop: 14 },
  title: { fontSize: 36, lineHeight: 42, fontWeight: '700', letterSpacing: -0.5 },
  sparkle: { position: 'absolute' },
});
