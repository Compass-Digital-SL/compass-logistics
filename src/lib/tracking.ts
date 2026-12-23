/**
 * The seam for a real tracking system.
 *
 * No system is connected today, so `lookUp` returns `not-connected` and the
 * page says so. Set PUBLIC_TRACKING_ENDPOINT to an endpoint that answers
 * GET ?reference=... with a `Shipment` (or 404) and the page shows it.
 */
export interface Shipment {
  status: string;
  events: { time: string; place: string; description: string }[];
}

export type LookUpResult =
  | { state: 'not-connected' }
  | { state: 'not-found' }
  | { state: 'failed' }
  | { state: 'found'; shipment: Shipment };

function isShipment(data: unknown): data is Shipment {
  if (typeof data !== 'object' || data === null) return false;
  const { status, events } = data as Partial<Shipment>;
  return (
    typeof status === 'string' &&
    Array.isArray(events) &&
    events.every((e) => e && [e.time, e.place, e.description].every((v) => typeof v === 'string'))
  );
}

export async function lookUp(reference: string, endpoint: string | undefined, get: typeof fetch = fetch): Promise<LookUpResult> {
  if (!endpoint) return { state: 'not-connected' };
  try {
    const response = await get(`${endpoint}?reference=${encodeURIComponent(reference)}`, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(15000),
    });
    if (response.status === 404) return { state: 'not-found' };
    if (!response.ok) return { state: 'failed' };
    const data: unknown = await response.json();
    return isShipment(data) ? { state: 'found', shipment: data } : { state: 'failed' };
  } catch {
    return { state: 'failed' };
  }
}
