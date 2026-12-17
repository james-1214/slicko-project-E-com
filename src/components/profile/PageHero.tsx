import { LinearGradient } from 'expo-linear-gradient';
import type { Icon } from 'phosphor-react-native';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';

import { GUTTER } from '../../theme/spacing';
import { mainGradient, premiumOrange } from './tokens';
import { usePalette } from './usePalette';

type Props = { icon: Icon; title: string; subtitle: string; right?: string };

/** Header band for each profile page: gradient hairline, premium-orange icon that zooms in, then title + subtitle. */
export function PageHero({ icon: I, title, subtitle, right }: Props) {
  const s = usePalette();
  return (
    <Animated.View entering={FadeInDown.duration(380)} style={[styles.card, { backgroundColor: s.card, borderColor: s.border }]}>
      <LinearGradient colors={mainGradient.colors} start={mainGradient.start} end={mainGradient.end} style={styles.bar} />
      <View style={styles.row}>
        <Animated.View entering={ZoomIn.springify().damping(12).delay(120)}>
          <LinearGradient colors={premiumOrange.colors} start={premiumOrange.start} end={premiumOrange.end} style={styles.icon}>
            <I size={28} weight="bold" color="#FFFFFF" />
          </LinearGradient>
        </Animated.View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.title, { color: s.textPrimary }]}>{title}</Text>
          <Text style={{ color: s.textSecondary, fontSize: 13, marginTop: 2 }}>{subtitle}</Text>
        </View>
        {right ? (
          <View style={[styles.pill, { backgroundColor: s.iconTint }]}>
            <Text style={{ color: s.accent, fontWeight: '800', fontSize: 13 }}>{right}</Text>
          </View>
        ) : null}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: GUTTER, borderRadius: 22, borderWidth: StyleSheet.hairlineWidth * 2, overflow: 'hidden' },
  bar: { height: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16 },
  icon: { width: 56, height: 56, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: '800' },
  pill: { paddingHorizontal: 12, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
});
