/**
 * The service list. This one file drives the services section, the quote form
 * options and the footer.
 *
 * - Set `enabled: false` to take a service off the whole site.
 * - Reorder entries to reorder the page.
 * - `span` is the panel's share of a 12-column row. Rows refill by themselves
 *   when a service is removed.
 *
 * These are proposed categories. Confirm each one before launch.
 */
export interface Service {
  id: string;
  name: string;
  summary: string;
  /** What to have ready when asking about this service. */
  bring: string;
  span: number;
  image?: { name: string; alt: string; position?: string };
  /** Line drawing used when there is no photograph. */
  drawing?: 'handover' | 'document' | 'chain';
  tone?: 'midnight' | 'silver' | 'graphite';
  enabled: boolean;
}

const all: Service[] = [
  {
    id: 'freight-forwarding',
    name: 'International freight forwarding',
    summary:
      'One plan for a shipment that crosses borders. We help choose the mode, line up the carriers and keep the handovers in order.',
    bring: 'Origin, destination, cargo type',
    span: 5,
    drawing: 'handover',
    tone: 'midnight',
    enabled: true,
  },
  {
    id: 'sea-freight',
    name: 'Sea freight',
    summary:
      'For heavier or bulkier goods where cost per unit matters more than speed. Ask about full containers or shared space.',
    bring: 'Volume, weight, ready date',
    span: 7,
    image: { name: 'sea', alt: 'Loaded container ship alongside quay cranes at a port', position: '62% 60%' },
    enabled: true,
  },
  {
    id: 'air-freight',
    name: 'Air freight',
    summary: 'For cargo with a deadline: urgent parts, high-value goods, or stock you cannot wait weeks for.',
    bring: 'Dimensions, weight, deadline',
    span: 7,
    image: { name: 'air', alt: 'White cargo aircraft parked on an airport apron with stairs at the door', position: '30% 45%' },
    enabled: true,
  },
  {
    id: 'road-transport',
    name: 'Road transportation',
    summary: 'Domestic and regional haulage, on its own or connecting your site to a port, airport or warehouse.',
    bring: 'Pickup, drop-off, load size',
    span: 5,
    image: { name: 'road', alt: 'Two freight trucks on a highway in low sun', position: '38% 60%' },
    enabled: true,
  },
  {
    id: 'customs-support',
    name: 'Customs clearance support',
    summary: 'Help preparing the paperwork a border asks for, so documents are ready before the cargo arrives.',
    bring: 'Commercial invoice, packing list',
    span: 4,
    drawing: 'document',
    tone: 'silver',
    enabled: true,
  },
  {
    id: 'warehousing',
    name: 'Warehousing & distribution',
    summary: 'Storage, handling and onward distribution for stock that needs somewhere to wait between arrival and sale.',
    bring: 'Pallet count, turnover, handling needs',
    span: 8,
    image: { name: 'warehouse', alt: 'Long warehouse aisle with goods racked to the ceiling on both sides', position: '50% 55%' },
    enabled: true,
  },
  {
    id: 'last-mile',
    name: 'Last-mile delivery',
    summary: 'The final leg, from distribution point to shop, site or customer.',
    bring: 'Drop count, area, delivery windows',
    span: 6,
    image: { name: 'lastmile', alt: 'White delivery van parked on a city street beside a brick building', position: '50% 60%' },
    enabled: true,
  },
  {
    id: 'supply-chain',
    name: 'Supply chain solutions',
    summary:
      'For regular movements rather than one-off shipments. We look at how your goods flow and coordinate transport, storage and delivery around it.',
    bring: 'Typical volumes, routes, current problems',
    span: 6,
    drawing: 'chain',
    tone: 'graphite',
    enabled: true,
  },
];

export const services = all.filter((service) => service.enabled);
