/** Indian PIN code: 6 digits, first digit 1–9. */
export const isValidPin = (v: string) => /^[1-9][0-9]{5}$/.test(v.trim());
