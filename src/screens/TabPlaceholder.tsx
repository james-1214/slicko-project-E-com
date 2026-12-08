import type { Icon } from 'phosphor-react-native';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState } from '../components/common/EmptyState';
import { useTabBarMetrics } from '../hooks/useTabBarMetrics';
import { useTheme } from '../theme/theme';

type Props = { icon: Icon; title: string; message: string };

/** Honest empty screen for tabs that are built in later stages. */
export function TabPlaceholder({ icon, title, message }: Props) {
  const { colors } = useTheme();
  const { top } = useSafeAreaInsets();
  const { contentInset } = useTabBarMetrics();
  return (
    <View style={[styles.root, { backgroundColor: colors.background, paddingTop: top, paddingBottom: contentInset }]}>
      <EmptyState icon={icon} title={title} message={message} />
    </View>
  );
}

const styles = StyleSheet.create({ root: { flex: 1, justifyContent: 'center' } });
