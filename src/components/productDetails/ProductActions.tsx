import { Cards, ShareNetwork } from 'phosphor-react-native';
import { Share, StyleSheet, View } from 'react-native';

import { sharedStore } from '../../store/persistedSet';
import { GUTTER } from '../../theme/spacing';
import { useTheme } from '../../theme/theme';
import { PressableScale } from '../common/PressableScale';
import { HeartButton } from '../home/HeartButton';

/** Similar, wishlist and share buttons under the product photo. */
export function ProductActions({ id, name, onSimilar }: { id: string; name: string; onSimilar: () => void }) {
  const { colors } = useTheme();
  const box = [styles.box, { backgroundColor: colors.surfaceMuted }];
  return (
    <View style={styles.row}>
      <PressableScale onPress={onSimilar} accessibilityLabel="Similar products" style={box}>
        <Cards size={22} color={colors.textPrimary} />
      </PressableScale>
      <View style={box}>
        <HeartButton id={id} name={name} size={34} />
      </View>
      <PressableScale onPress={() => { sharedStore.touch(id); Share.share({ message: `${name} on SLICKO` }); }} accessibilityLabel="Share product" style={box}>
        <ShareNetwork size={22} color={colors.textPrimary} />
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10, paddingHorizontal: GUTTER, paddingTop: 12 },
  box: { flex: 1, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
});
