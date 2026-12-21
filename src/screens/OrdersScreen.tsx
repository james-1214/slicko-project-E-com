import { router } from 'expo-router';
import { Package } from 'phosphor-react-native';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { EmptyState } from '../components/common/EmptyState';
import { PressableScale } from '../components/common/PressableScale';
import { OrderCard, isActive } from '../components/orders/OrderCard';
import { Page } from '../components/profile/Page';
import { PageHero } from '../components/profile/PageHero';
import { RemoteState } from '../components/profile/RemoteState';
import { usePalette } from '../components/profile/usePalette';
import { useRemote } from '../hooks/useRemote';
import { getOrders } from '../services/account';
import { GUTTER } from '../theme/spacing';

const FILTERS = ['All', 'Active', 'Delivered', 'Cancelled'] as const;
type Filter = (typeof FILTERS)[number];

/** My Orders: filter chips, order cards, expandable tracker. Real data only (GET /orders). */
export default function OrdersScreen() {
  const s = usePalette();
  const state = useRemote(getOrders);
  const [filter, setFilter] = useState<Filter>('All');
  const orders = state.data ?? [];
  const list = useMemo(
    () => orders.filter((o) => (filter === 'All' ? true : filter === 'Active' ? isActive(o.status) : filter === 'Delivered' ? o.status === 'delivered' : o.status === 'cancelled')),
    [orders, filter],
  );
  return (
    <Page title="My Orders">
      <PageHero icon={Package} title="My Orders" subtitle="Track and manage your orders" right={state.data ? `${orders.length}` : undefined} />
      <RemoteState status={state.status} error={state.error} retry={state.retry} hasData={!!state.data}>
        {orders.length === 0 ? (
          <EmptyState icon={Package} title="No orders yet" message="When you place an order it shows up here with its progress." actionLabel="Start shopping" onAction={() => router.navigate('/home')} />
        ) : (
          <>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
              {FILTERS.map((f) => (
                <PressableScale key={f} onPress={() => setFilter(f)} accessibilityRole="tab" accessibilityState={{ selected: filter === f }} style={[styles.chip, { backgroundColor: filter === f ? s.accent : s.card, borderColor: filter === f ? s.accent : s.border }]}>
                  <Text style={{ color: filter === f ? '#FFFFFF' : s.textPrimary, fontWeight: '700', fontSize: 13 }}>{f}</Text>
                </PressableScale>
              ))}
            </ScrollView>
            {list.length ? list.map((o, i) => <OrderCard key={o.orderId} order={o} index={i} />) : <Text style={{ color: s.textSecondary, textAlign: 'center', marginTop: 32 }}>No {filter.toLowerCase()} orders.</Text>}
          </>
        )}
      </RemoteState>
    </Page>
  );
}

const styles = StyleSheet.create({
  chips: { paddingHorizontal: GUTTER, gap: 8, paddingVertical: 2 },
  chip: { paddingHorizontal: 16, height: 36, borderRadius: 18, borderWidth: StyleSheet.hairlineWidth * 2, alignItems: 'center', justifyContent: 'center' },
});
