/**
 * Reads a shipment reference and says what kind it is.
 *
 * Container numbers (ISO 6346) and air waybill numbers both end in a check
 * digit, so a mistyped one can be caught here without any shipment data.
 */
export type Reference =
  | { ok: true; kind: 'container' | 'awb' | 'reference'; value: string; label: string; parts: { name: string; value: string }[] }
  | { ok: false; error: string };

/** ISO 6346 letter values: count up from 10, skipping multiples of 11. */
const letterValues = new Map<string, number>();
for (let code = 65, value = 10; code <= 90; code++, value++) {
  if (value % 11 === 0) value++;
  letterValues.set(String.fromCharCode(code), value);
}

export function containerCheckDigit(firstTen: string): number {
  const sum = [...firstTen].reduce((total, char, i) => total + (letterValues.get(char) ?? Number(char)) * 2 ** i, 0);
  return (sum % 11) % 10;
}

export const normaliseReference = (input: string) => input.toUpperCase().replace(/[\s\-/.]/g, '');

export function readReference(input: string): Reference {
  const value = normaliseReference(input);

  if (!value) return { ok: false, error: 'Enter a shipment reference.' };
  if (/[^A-Z0-9]/.test(value)) return { ok: false, error: 'Use only letters, numbers, spaces and hyphens.' };

  if (/^[A-Z]{3}[UJZ]\d{7}$/.test(value)) {
    if (containerCheckDigit(value.slice(0, 10)) !== Number(value[10])) {
      return {
        ok: false,
        error: 'That container number has a typing error. Its last digit does not match the rest, so compare it with your documents.',
      };
    }
    return {
      ok: true,
      kind: 'container',
      value,
      label: 'Container number',
      parts: [
        { name: 'Owner', value: value.slice(0, 3) },
        { name: 'Category', value: value[3] },
        { name: 'Serial', value: value.slice(4, 10) },
        { name: 'Check digit', value: value[10] },
      ],
    };
  }

  if (/^\d{11}$/.test(value)) {
    if (Number(value.slice(3, 10)) % 7 !== Number(value[10])) {
      return {
        ok: false,
        error: 'That air waybill number has a typing error. Its last digit does not match the rest, so compare it with your documents.',
      };
    }
    return {
      ok: true,
      kind: 'awb',
      value,
      label: 'Air waybill number',
      parts: [
        { name: 'Airline prefix', value: value.slice(0, 3) },
        { name: 'Serial', value: value.slice(3, 10) },
        { name: 'Check digit', value: value[10] },
      ],
    };
  }

  if (value.length < 6) return { ok: false, error: 'That is too short. References have at least 6 characters.' };
  if (value.length > 20) return { ok: false, error: 'That is too long. References have at most 20 characters.' };
  if (!/\d/.test(value)) return { ok: false, error: 'References include at least one number. Check your booking documents.' };

  return { ok: true, kind: 'reference', value, label: 'Booking reference', parts: [{ name: 'Reference', value }] };
}
