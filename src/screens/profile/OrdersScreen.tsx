import { router } from 'expo-router';
import { Package } from 'phosphor-react-native';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { PressableScale } from '../../components/common/PressableScale';
import { ProductImage } from '../../components/profile/ProductImage';
import { addressActions, useAddresses } from '../../hooks/useAddresses';
import { getMyOrders, OrderSummary } from '../../services/profile';
import { useTheme } from '../../theme/theme';
import { formatPrice } from '../../utils/format';
import { ListScreen } from './ListScreen';

/** Tap an order to see where it is being delivered. */
function OrderRow({ order }: { order: OrderSummary }) {
  const { colors, typography } = useTheme();
  const [open, setOpen] = useState(false);
  const { items } = useAddresses();
  const address = items.find((a) => a.isDefault) ?? items[0];
  const muted = [typography.caption, { color: colors.textSecondary, marginTop: 2 }];

  return (
    <View>
      <PressableScale scaleTo={0.99} onPress={() => setOpen(!open)} accessibilityRole="button" style={styles.row}>
        <ProductImage id={order.productId} uri={order.imageUrl} imageKey={order.imageKey} style={styles.image} />
        <View style={{ flex: 1 }}>
          <Text style={[typography.caption, { color: colors.accent, fontWeight: '700' }]}>{order.status}, {order.date}</Text>
          <Text numberOfLines={1} style={[typography.body, { color: colors.textPrimary, fontWeight: '700' }]}>{order.title}</Text>
          <Text style={muted}>{order.brand}, {order.variant}</Text>
          <Text style={[typography.heading, { color: colors.textPrimary, fontSize: 15, marginTop: 4 }]}>{formatPrice(order.total)}</Text>
        </View>
      </PressableScale>
      {open ? (
        <View style={[styles.detail, { borderTopColor: colors.border }]}>
          <Text style={[typography.body, { color: colors.textPrimary, fontWeight: '700' }]}>Delivery address</Text>
          <Text style={muted}>
            {address ? `${address.fullName}, ${address.mobile}\n${address.houseNo}, ${address.street}\n${address.city}, ${address.state} ${address.pincode}` : 'No saved address yet'}
          </Text>
          <PressableScale onPress={() => router.push({ pathname: '/product/[id]', params: { id: order.productId } })} style={styles.link}>
            <Text style={{ color: colors.accent, fontWeight: '700' }}>View product</Text>
          </PressableScale>
        </View>
      ) : null}
    </View>
  );
}

export default function OrdersScreen() {
  useEffect(() => {
    addressActions.load();
  }, []);
  return <ListScreen title="My Orders" icon={Package} empty="No orders yet" load={getMyOrders} keyOf={(o) => o.id} row={(o) => <OrderRow order={o} />} />;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12 },
  image: { width: 84, height: 108, borderRadius: 12 },
  detail: { borderTopWidth: 1, marginTop: 12, paddingTop: 12 },
  link: { paddingTop: 12 },
});
