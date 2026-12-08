import { router } from 'expo-router';
import { MagnifyingGlass, X } from 'phosphor-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { GUTTER } from '../../theme/spacing';
import { elevation, useTheme } from '../../theme/theme';

/** Camera / search-by-image is intentionally omitted: it needs an image-search backend + picker not in the project yet. */
export function ExploreSearchBar() {
  const theme = useTheme();
  const { colors } = theme;
  const [q, setQ] = useState('');
  const submit = () => {
    const v = q.trim();
    if (v) router.push({ pathname: '/search', params: { q: v } });
  };
  return (
    <View style={[styles.bar, elevation(theme, 1), { backgroundColor: colors.card, borderColor: colors.border }]}>
      <MagnifyingGlass size={22} color={colors.textPrimary} />
      <TextInput
        value={q}
        onChangeText={setQ}
        onSubmitEditing={submit}
        returnKeyType="search"
        autoCorrect={false}
        placeholder="Search styles, trends, creators..."
        placeholderTextColor={colors.textMuted}
        accessibilityLabel="Search styles, trends and creators"
        style={[styles.input, { color: colors.textPrimary }]}
      />
      {q ? (
        <Pressable onPress={() => setQ('')} hitSlop={10} accessibilityRole="button" accessibilityLabel="Clear search">
          <X size={18} weight="bold" color={colors.textMuted} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { marginHorizontal: GUTTER, height: 54, borderRadius: 27, borderWidth: StyleSheet.hairlineWidth * 2, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 18 },
  input: { flex: 1, fontSize: 15, height: '100%', paddingVertical: 0 },
});
