import { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { setDeliveryPin, useDeliveryLocation } from '../../hooks/useDeliveryLocation';
import { useTheme } from '../../theme/theme';
import { isValidPin } from '../../utils/validation';
import { BottomSheet } from '../common/BottomSheet';
import { PressableScale } from '../common/PressableScale';

type Props = { visible: boolean; onClose: () => void };

export function LocationSheet({ visible, onClose }: Props) {
  const { colors, typography } = useTheme();
  const { pin } = useDeliveryLocation();
  const [value, setValue] = useState('');
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (visible) {
      setValue(pin ?? '');
      setTouched(false);
    }
  }, [visible, pin]);

  const valid = isValidPin(value);
  const save = async () => {
    setTouched(true);
    if (!valid) return;
    await setDeliveryPin(value.trim());
    onClose();
  };

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Delivery location">
      <Text style={[typography.body, { color: colors.textSecondary, marginBottom: 14 }]}>
        Enter your PIN code to see delivery availability for your area.
      </Text>
      <TextInput
        value={value}
        onChangeText={(t) => setValue(t.replace(/\D/g, '').slice(0, 6))}
        placeholder="6-digit PIN code"
        placeholderTextColor={colors.textMuted}
        keyboardType="number-pad"
        maxLength={6}
        returnKeyType="done"
        onSubmitEditing={save}
        accessibilityLabel="PIN code"
        style={[
          styles.input,
          { color: colors.textPrimary, backgroundColor: colors.surfaceMuted, borderColor: touched && !valid ? colors.accent : colors.border },
        ]}
      />
      {touched && !valid ? (
        <Text accessibilityLiveRegion="polite" style={[typography.caption, { color: colors.accent, marginTop: 6 }]}>
          Enter a valid 6-digit PIN code.
        </Text>
      ) : null}
      <View style={styles.row}>
        {pin ? (
          <PressableScale
            accessibilityRole="button"
            onPress={async () => {
              await setDeliveryPin(null);
              onClose();
            }}
            style={[styles.btn, { borderColor: colors.border, borderWidth: 1, flex: 1 }]}
          >
            <Text style={[typography.heading, { color: colors.textPrimary, fontSize: 15 }]}>Remove</Text>
          </PressableScale>
        ) : null}
        <PressableScale accessibilityRole="button" onPress={save} style={[styles.btn, { backgroundColor: colors.accent, flex: 2 }]}>
          <Text style={[typography.heading, { color: colors.onAccent, fontSize: 15 }]}>Save location</Text>
        </PressableScale>
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  input: { height: 52, borderRadius: 16, borderWidth: 1, paddingHorizontal: 16, fontSize: 17, letterSpacing: 2 },
  row: { flexDirection: 'row', gap: 12, marginTop: 20 },
  btn: { height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
});
