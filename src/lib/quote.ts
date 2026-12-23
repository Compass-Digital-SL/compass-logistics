export const requiredFields = {
  name: 'Enter your full name.',
  company: 'Enter your company name.',
  email: 'Enter your business email.',
  phone: 'Enter a phone number.',
  service: 'Choose the service you need.',
  origin: 'Enter where the cargo starts.',
  destination: 'Enter where the cargo is going.',
  cargo: 'Describe the cargo.',
} as const;

export type Quote = Record<string, string>;

/** Returns one message per field that needs attention. */
export function validateQuote(quote: Quote, today: string): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const [field, message] of Object.entries(requiredFields)) {
    if (!quote[field]?.trim()) errors[field] = message;
  }
  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(quote.email.trim())) {
    errors.email = 'Enter an email address in the format name@company.com.';
  }
  if (!errors.phone) {
    const digits = quote.phone.replace(/\D/g, '').length;
    if (/[^\d\s()+\-.]/.test(quote.phone) || digits < 7 || digits > 15) {
      errors.phone = 'Enter a phone number with 7 to 15 digits, including the country code.';
    }
  }
  if (quote.date && quote.date < today) errors.date = 'Choose today or a later date.';
  return errors;
}

/** Bots fill hidden fields and submit within moments. People do neither. */
export const looksAutomated = (trap: string, elapsedMs: number) => trap !== '' || elapsedMs < 3000;

export type SendResult = 'sent' | 'not-connected' | 'failed';

/** Only reports `sent` when the server has confirmed it. */
export async function sendQuote(quote: Quote, endpoint: string | undefined, post: typeof fetch = fetch): Promise<SendResult> {
  if (!endpoint) return 'not-connected';
  try {
    const response = await post(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(quote),
      signal: AbortSignal.timeout(20000),
    });
    return response.ok ? 'sent' : 'failed';
  } catch {
    return 'failed';
  }
}
