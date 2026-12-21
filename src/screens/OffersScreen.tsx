import { router } from 'expo-router';
import { Tag } from 'phosphor-react-native';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { EmptyState } from '../components/common/EmptyState';
import { PressableScale } from '../components/common/PressableScale';
import { Page } from '../components/profile/Page';
import { PageHero } from '../components/profile/PageHero';
import { RemoteState } from '../components/profile/RemoteState';
import { usePalette } from '../components/profile/usePalette';
import { useRemote } from '../hooks/useRemote';
import { getAvailableCoupons } from '../services/coupon';
import { brand } from '../theme/colors';
import { GUTTER } from '../theme/spacing';

/** Coupons the backend says this customer can use (same source as the cart's coupon sheet). */
export default function OffersScreen() {
  const s = usePalette();
  const st = useRemote(getAvailableCoupons);
  const list = st.data ?? [];
  return (
    <Page title="Coupons & Offers">
      <PageHero icon={Tag} title="Coupons & Offers" subtitle="Apply them at checkout" right={list.length ? `${list.length}` : undefined} />
      <RemoteState status={st.status} error={st.error} retry={st.retry} hasData={!!st.data}>
        {list.length === 0 ? (
          <EmptyState icon={Tag} title="No offers right now" message="New coupons and member deals will show up here." />
        ) : (
          <View style={{ paddingHorizontal: GUTTER, gap: 12 }}>
            {list.map((c, i) => {
              const off = !!c.ineligibleReason;
              return (
                <Animated.View key={c.code} entering={FadeInDown.delay(Math.min(i, 6) * 70).duration(340)}>
                  <PressableScale scaleTo={0.98} onPress={() => router.navigate('/cart')} accessibilityRole="button" accessibilityLabel={`${c.code}. ${c.title}. Open bag to apply`} style={[styles.card, { backgroundColor: s.card, borderColor: s.border, opacity: off ? 0.75 : 1 }]}>
                    <View style={[styles.code, { borderColor: off ? s.border : brand.orange }]}>
                      <Text style={{ color: off ? s.textSecondary : brand.orange, fontWeight: '900', letterSpacing: 1, fontSize: 14 }}>{c.code}</Text>
                    </View>
                    <Text style={{ color: s.textPrimary, fontWeight: '800', fontSize: 16, marginTop: 10 }}>{c.title}</Text>
                    {c.description ? <Text style={{ color: s.textSecondary, fontSize: 13, marginTop: 3 }}>{c.description}</Text> : null}
                    <Text style={{ color: off ? s.textSecondary : s.accent, fontWeight: '700', fontSize: 12.5, marginTop: 10 }}>
                      {off ? c.ineligibleReason : 'Tap to apply in your bag'}
                    </Text>
                  </PressableScale>
                </Animated.View>
              );
            })}
          </View>
        )}
      </RemoteState>
    </Page>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 20, borderWidth: StyleSheet.hairlineWidth * 2, padding: 16 },
  code: { alignSelf: 'flex-start', borderWidth: 1.5, borderStyle: 'dashed', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 5 },
});
