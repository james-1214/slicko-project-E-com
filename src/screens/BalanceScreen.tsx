import { LinearGradient } from 'expo-linear-gradient';
import { ArrowDownLeft, ArrowUpRight, Receipt, Wallet } from 'phosphor-react-native';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { EmptyState } from '../components/common/EmptyState';
import { PressableScale } from '../components/common/PressableScale';
import { Page } from '../components/profile/Page';
import { BalanceIcon3D } from '../components/profile/Icons3D';
import { RemoteState } from '../components/profile/RemoteState';
import { usePalette } from '../components/profile/usePalette';
import { useRemote } from '../hooks/useRemote';
import { getBalance } from '../services/account';
import { brand } from '../theme/colors';
import { GUTTER } from '../theme/spacing';
import type { BalanceEntry } from '../types/account';
import { formatPrice } from '../utils/format';

const FILTERS = ['All', 'Credited', 'Used'] as const;
type Filter = (typeof FILTERS)[number];
const SOURCE: Record<string, string> = { cashback: 'Cashback', refund: 'Refund', referral: 'Invite reward', order: 'Used on an order' };
const sourceLabel = (e: BalanceEntry) => (e.source ? SOURCE[e.source] ?? e.source : e.type === 'credit' ? 'Credited' : 'Used');
const day = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

/**
 * SLICKO Balance (a wallet like Meesho Balance): what you have now, what was credited (refunds, cashback,
 * rewards) and what was used. Real data only (GET /me/balance); the app never makes up an amount.
 */
export default function BalanceScreen() {
  const s = usePalette();
  const st = useRemote(getBalance);
  const [filter, setFilter] = useState<Filter>('All');
  const b = st.data;
  const entries = b?.entries ?? [];
  const credited = useMemo(() => entries.filter((e) => e.type === 'credit').reduce((t, e) => t + e.amount, 0), [entries]);
  const used = useMemo(() => entries.filter((e) => e.type === 'debit').reduce((t, e) => t + e.amount, 0), [entries]);
  const list = entries.filter((e) => (filter === 'All' ? true : filter === 'Credited' ? e.type === 'credit' : e.type === 'debit'));

  return (
    <Page title="SLICKO Balance">
      <RemoteState status={st.status} error={st.error} retry={st.retry} hasData={!!b} skeletons={2}>
        {b ? (
          <>
            <Animated.View entering={FadeInDown.duration(380)} style={[styles.hero]}>
              <LinearGradient colors={[brand.blue, brand.purple, brand.gradientPink]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
              <View style={styles.heroTop}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.heroLabel}>Available balance</Text>
                  <Text accessibilityLabel={`Available balance ${formatPrice(b.available, b.currency)}`} style={styles.heroAmount}>{formatPrice(b.available, b.currency)}</Text>
                  <Text style={styles.heroNote}>Use it on your next order</Text>
                </View>
                <BalanceIcon3D size={92} />
              </View>
              <View style={styles.heroStats}>
                <View style={styles.stat}><Text style={styles.statLabel}>Credited</Text><Text style={styles.statValue}>{formatPrice(credited, b.currency)}</Text></View>
                <View style={styles.statDivider} />
                <View style={styles.stat}><Text style={styles.statLabel}>Used</Text><Text style={styles.statValue}>{formatPrice(used, b.currency)}</Text></View>
              </View>
            </Animated.View>

            <View style={{ paddingHorizontal: GUTTER }}>
              <Text accessibilityRole="header" style={{ color: s.textPrimary, fontWeight: '800', fontSize: 17 }}>Balance activity</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
              {FILTERS.map((f) => (
                <PressableScale key={f} onPress={() => setFilter(f)} accessibilityRole="tab" accessibilityState={{ selected: filter === f }} style={[styles.chip, { backgroundColor: filter === f ? s.accent : s.card, borderColor: filter === f ? s.accent : s.border }]}>
                  <Text style={{ color: filter === f ? '#FFFFFF' : s.textPrimary, fontWeight: '700', fontSize: 13 }}>{f}</Text>
                </PressableScale>
              ))}
            </ScrollView>

            {list.length === 0 ? (
              <EmptyState icon={Receipt} title={entries.length ? `Nothing ${filter.toLowerCase()} yet` : 'No balance activity yet'} message="Refunds, cashback and rewards from SLICKO will show up here." />
            ) : (
              <View style={[styles.list, { backgroundColor: s.card, borderColor: s.border }]}>
                {list.map((e, i) => {
                  const credit = e.type === 'credit';
                  const c = credit ? brand.blue : brand.pink;
                  return (
                    <View key={e.id} style={[styles.row, i < list.length - 1 && { borderBottomColor: s.border, borderBottomWidth: StyleSheet.hairlineWidth * 2 }]}>
                      <View style={[styles.dir, { backgroundColor: c + '1F' }]}>{credit ? <ArrowDownLeft size={18} weight="bold" color={c} /> : <ArrowUpRight size={18} weight="bold" color={c} />}</View>
                      <View style={{ flex: 1, minWidth: 0 }}>
                        <Text numberOfLines={1} style={{ color: s.textPrimary, fontWeight: '700', fontSize: 14.5 }}>{e.title}</Text>
                        <Text numberOfLines={1} style={{ color: s.textSecondary, fontSize: 12.5, marginTop: 2 }}>{sourceLabel(e)} · {day(e.at)}</Text>
                      </View>
                      <Text style={{ color: credit ? brand.blue : s.textPrimary, fontWeight: '800', fontSize: 15 }}>{credit ? '+' : '−'}{formatPrice(e.amount, b.currency)}</Text>
                    </View>
                  );
                })}
              </View>
            )}

            <View style={[styles.how, { backgroundColor: s.card, borderColor: s.border }]}>
              <View style={styles.howHead}><Wallet size={20} weight="bold" color={s.accent} /><Text style={{ color: s.textPrimary, fontWeight: '800', fontSize: 15 }}>How SLICKO Balance works</Text></View>
              {['Refunds, cashback and rewards are added to your balance.', 'Your balance can be used to pay for your next order.', 'Every credit and use is listed above.'].map((t, i) => (
                <View key={t} style={styles.howRow}>
                  <View style={[styles.num, { backgroundColor: s.iconTint }]}><Text style={{ color: s.accent, fontWeight: '800', fontSize: 12 }}>{i + 1}</Text></View>
                  <Text style={{ flex: 1, color: s.textSecondary, fontSize: 13.5, lineHeight: 19 }}>{t}</Text>
                </View>
              ))}
            </View>
          </>
        ) : null}
      </RemoteState>
    </Page>
  );
}

const styles = StyleSheet.create({
  hero: { marginHorizontal: GUTTER, borderRadius: 26, overflow: 'hidden', padding: 20 },
  heroTop: { flexDirection: 'row', alignItems: 'center' },
  heroLabel: { color: 'rgba(255,255,255,0.85)', fontSize: 13, fontWeight: '600' },
  heroAmount: { color: '#FFFFFF', fontSize: 36, fontWeight: '800', marginTop: 4, letterSpacing: -0.5 },
  heroNote: { color: 'rgba(255,255,255,0.85)', fontSize: 12.5, marginTop: 4 },
  heroStats: { flexDirection: 'row', marginTop: 18, borderRadius: 16, backgroundColor: 'rgba(8,15,43,0.28)', paddingVertical: 12 },
  stat: { flex: 1, alignItems: 'center' },
  statLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 12 },
  statValue: { color: '#FFFFFF', fontWeight: '800', fontSize: 16, marginTop: 2 },
  statDivider: { width: StyleSheet.hairlineWidth * 2, backgroundColor: 'rgba(255,255,255,0.4)' },
  chips: { paddingHorizontal: GUTTER, gap: 8 },
  chip: { paddingHorizontal: 16, height: 36, borderRadius: 18, borderWidth: StyleSheet.hairlineWidth * 2, alignItems: 'center', justifyContent: 'center' },
  list: { marginHorizontal: GUTTER, borderRadius: 20, borderWidth: StyleSheet.hairlineWidth * 2, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 13 },
  dir: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  how: { marginHorizontal: GUTTER, borderRadius: 20, borderWidth: StyleSheet.hairlineWidth * 2, padding: 16, gap: 12 },
  howHead: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  howRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  num: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
});
