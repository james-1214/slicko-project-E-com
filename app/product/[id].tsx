import { useLocalSearchParams } from 'expo-router';
import { TShirt } from 'phosphor-react-native';
import { View } from 'react-native';

import { EmptyState } from '../../src/components/common/EmptyState';
import { ScreenHeader } from '../../src/components/common/ScreenHeader';
import { useTheme } from '../../src/theme/theme';

/** Route stub so every product link resolves. Real detail screen is a later stage. */
export default function ProductScreen() {
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScreenHeader title="Product" />
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <EmptyState icon={TShirt} title="Product details" message={`Product ${id} — the detail screen is built in a later stage.`} />
      </View>
    </View>
  );
}
