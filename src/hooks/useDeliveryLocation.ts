import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';

/**
 * Tiny persisted store for the delivery PIN. No fake default: until the
 * customer picks a location it is `null` and the UI says "Select location".
 * (City / address resolution will come from the backend.)
 */
const KEY = 'slicko.deliveryPin';
type State = { pin: string | null; hydrated: boolean };

let state: State = { pin: null, hydrated: false };
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const set = (next: Partial<State>) => {
  state = { ...state, ...next };
  emit();
};

AsyncStorage.getItem(KEY)
  .then((v) => set({ pin: v, hydrated: true }))
  .catch(() => set({ hydrated: true }));

export const setDeliveryPin = async (pin: string | null) => {
  set({ pin });
  try {
    if (pin) await AsyncStorage.setItem(KEY, pin);
    else await AsyncStorage.removeItem(KEY);
  } catch {
    /* non-fatal: value stays in memory for this session */
  }
};

export function useDeliveryLocation() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state,
    () => state,
  );
}
