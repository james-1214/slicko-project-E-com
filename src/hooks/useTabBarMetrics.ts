import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const TAB_PILL_HEIGHT = 66;
/** How far the raised centre Cart button rises above the pill. */
export const TAB_CENTER_OVERHANG = 24;
const SIDE_MARGIN = 16;

/**
 * Single source of truth for floating tab bar geometry.
 * Screens use `contentInset` as bottom padding so nothing is ever hidden.
 */
export function useTabBarMetrics() {
  const { bottom } = useSafeAreaInsets();
  const bottomOffset = Math.max(bottom, 12);
  return {
    pillHeight: TAB_PILL_HEIGHT,
    sideMargin: SIDE_MARGIN,
    bottomOffset,
    contentInset: TAB_PILL_HEIGHT + bottomOffset + TAB_CENTER_OVERHANG + 12,
  };
}
