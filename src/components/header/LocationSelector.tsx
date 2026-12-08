import { CaretDown, MapPin } from 'phosphor-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { useDeliveryLocation } from '../../hooks/useDeliveryLocation';
import { useTheme } from '../../theme/theme';
import { LocationSheet } from './LocationSheet';

export function LocationSelector() {
  const { colors } = useTheme();
  const { pin } = useDeliveryLocation();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Pressable
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={pin ? `Delivery location PIN ${pin}. Change` : 'Select delivery location'}
        hitSlop={8}
        style={styles.row}
      >
        <MapPin size={22} weight="fill" color={colors.accent} />
        <Text style={[styles.text, { color: colors.textPrimary }]}>{pin ? 'Delivering to' : ''}</Text>
        <Text style={[styles.text, styles.value, { color: colors.textPrimary }]} numberOfLines={1}>
          {pin ? pin : 'Select delivery location'}
        </Text>
        <CaretDown size={14} weight="bold" color={colors.textPrimary} />
      </Pressable>
      <LocationSheet visible={open} onClose={() => setOpen(false)} />
    </>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 5, alignSelf: 'flex-start', height: 30 },
  text: { fontSize: 14.5 },
  value: { fontWeight: '700' },
});
