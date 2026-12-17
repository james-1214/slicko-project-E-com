import { CaretDown, Check } from 'phosphor-react-native';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, LinearTransition } from 'react-native-reanimated';

import { brand } from '../../theme/colors';
import { GUTTER } from '../../theme/spacing';
import type { Order, OrderStatus } from '../../types/checkout';
import { formatPrice } from '../../utils/format';
import { ORDER_STATUS_LABEL } from '../../utils/orderLabels';
import { PressableScale } from '../common/PressableScale';
import { ArtImage } from '../home/ArtImage';
import { usePalette } from '../profile/usePalette';

const STEPS: { key: OrderStatus; label: string }[] = [
  { key: 'placed', label: 'Order placed' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'packed', label: 'Packed' },
  { key: 'shipped', label: 'Shipped' },
  { key: 'delivered', label: 'Delivered' },
];
export const isActive = (s: string) => ['pending_payment', 'placed', 'confirmed', 'packed', 'shipped', 'out_for_delivery'].includes(s);
/** Brand colours only: in progress = orange, delivered = blue, cancelled = pink. */
const tone = (s: string) => (isActive(s) ? brand.orange : s === 'delivered' ? brand.blue : brand.pink);
const label = (s: string) => ORDER_STATUS_LABEL[s as OrderStatus] ?? s.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase());
const day = (iso?: string) => (iso ? new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '');

/** Progress steps. The backend sends the current status (and an estimated delivery date), so steps up to it are ticked. */
function Timeline({ order }: { order: Order }) {
  const s = usePalette();
  const reached = STEPS.findIndex((x) => x.key === order.status);
  return (
    <Animated.View entering={FadeIn.duration(260)} style={{ marginTop: 14 }}>
      {STEPS.map((st, i) => {
        const done = i <= reached;
        return (
          <View key={st.key} style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ alignItems: 'center' }}>
              <View style={[styles.dot, { backgroundColor: done ? s.accent : s.backgroundSecondary, borderColor: done ? s.accent : s.border }]}>
                {done ? <Check size={11} weight="bold" color="#FFFFFF" /> : null}
              </View>
              {i < STEPS.length - 1 ? <View style={[styles.line, { backgroundColor: i < reached ? s.accent : s.border }]} /> : null}
            </View>
            <View style={{ paddingBottom: 14, flex: 1 }}>
              <Text style={{ color: done ? s.textPrimary : s.textSecondary, fontWeight: done ? '700' : '500', fontSize: 14 }}>{st.label}</Text>
              {st.key === 'delivered' && !done && order.estimatedDelivery ? <Text style={{ color: s.textSecondary, fontSize: 12 }}>Expected {day(order.estimatedDelivery)}</Text> : null}
            </View>
          </View>
        );
      })}
    </Animated.View>
  );
}

/** One order: id + date + status chip, up to 3 items, total, and an expandable tracker. */
export function OrderCard({ order, index }: { order: Order; index: number }) {
  const s = usePalette();
  const [open, setOpen] = useState(false);
  const live = isActive(order.status);
  const canTrack = order.status !== 'cancelled' && order.status !== 'preview';
  const items = order.sellers.flatMap((g) => g.items);
  return (
    <Animated.View entering={FadeInDown.delay(Math.min(index, 6) * 70).duration(380)} layout={LinearTransition.springify().damping(18)} style={[styles.card, { backgroundColor: s.card, borderColor: s.border }]}>
      <View style={styles.rowBetween}>
        <View style={{ flex: 1 }}>
          <Text style={{ color: s.textPrimary, fontWeight: '800', fontSize: 15 }}>Order #{order.orderId.slice(-8).toUpperCase()}</Text>
          {order.placedAt ? <Text style={{ color: s.textSecondary, fontSize: 12.5, marginTop: 2 }}>Placed {day(order.placedAt)}</Text> : null}
        </View>
        <View style={[styles.pill, { backgroundColor: tone(order.status) + '1F' }]}>
          <View style={[styles.pillDot, { backgroundColor: tone(order.status) }]} />
          <Text style={{ color: tone(order.status), fontWeight: '800', fontSize: 12 }}>{label(order.status)}</Text>
        </View>
      </View>

      {items.slice(0, 3).map((it) => (
        <View key={it.id} style={styles.item}>
          <ArtImage image={it} label={it.name} style={styles.thumb} />
          <View style={{ flex: 1 }}>
            <Text numberOfLines={1} style={{ color: s.textPrimary, fontWeight: '700', fontSize: 14 }}>{it.name}</Text>
            <Text style={{ color: s.textSecondary, fontSize: 12.5, marginTop: 2 }}>{it.size ? `Size ${it.size} · ` : ''}Qty {it.quantity}</Text>
          </View>
          <Text style={{ color: s.textPrimary, fontWeight: '700' }}>{formatPrice(it.price * it.quantity, order.currency)}</Text>
        </View>
      ))}
      {items.length > 3 ? <Text style={{ color: s.textSecondary, fontSize: 12.5, marginTop: 8 }}>+ {items.length - 3} more item{items.length - 3 > 1 ? 's' : ''}</Text> : null}

      <View style={[styles.foot, { borderTopColor: s.border }]}>
        <View>
          <Text style={{ color: s.textSecondary, fontSize: 12 }}>Total</Text>
          <Text style={{ color: s.textPrimary, fontWeight: '800', fontSize: 17 }}>{formatPrice(order.pricing.payable, order.currency)}</Text>
        </View>
        {canTrack ? (
          <PressableScale onPress={() => setOpen((o) => !o)} accessibilityRole="button" accessibilityState={{ expanded: open }} accessibilityLabel={live ? 'Track order' : 'View details'} style={[styles.btn, { backgroundColor: live ? s.accent : s.backgroundSecondary }]}>
            <Text style={{ color: live ? '#FFFFFF' : s.textPrimary, fontWeight: '700', fontSize: 13.5 }}>{live ? 'Track order' : 'View details'}</Text>
            <View style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }}><CaretDown size={14} weight="bold" color={live ? '#FFFFFF' : s.textPrimary} /></View>
          </PressableScale>
        ) : null}
      </View>
      {open && canTrack ? <Timeline order={order} /> : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: GUTTER, marginBottom: 14, padding: 16, borderRadius: 22, borderWidth: StyleSheet.hairlineWidth * 2 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, height: 28, borderRadius: 14 },
  pillDot: { width: 7, height: 7, borderRadius: 4 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 14 },
  thumb: { width: 52, height: 60, borderRadius: 12 },
  foot: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 16, paddingTop: 14, borderTopWidth: StyleSheet.hairlineWidth * 2 },
  btn: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 16, height: 40, borderRadius: 20 },
  dot: { width: 20, height: 20, borderRadius: 10, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  line: { width: 2, flex: 1, minHeight: 18 },
});
