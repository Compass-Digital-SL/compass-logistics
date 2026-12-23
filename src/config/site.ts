/**
 * Company details. Anything not yet confirmed is `null`: the page then says
 * the detail is still to be added. Never fill these with invented values.
 */
export const site = {
  name: 'Compass Logistics',
  tagline: 'Every Move, Under Control.',
  title: 'Compass Logistics | Freight & Supply Chain Solutions',
  description:
    'Explore logistics and freight solutions for businesses. Contact Compass Logistics to discuss cargo transportation, freight forwarding and supply chain requirements.',
  contact: {
    email: null as string | null,
    phone: null as string | null,
    address: null as string | null,
    hours: null as string | null,
  },
  /** Add { label, href } entries once the profiles exist. Empty hides the block. */
  social: [] as { label: string; href: string }[],
};

export const nav = [
  { label: 'Services', href: '/#services' },
  { label: 'Process', href: '/#process' },
  { label: 'Industries', href: '/#industries' },
  { label: 'Network', href: '/#network' },
  { label: 'About', href: '/#about' },
  { label: 'FAQ', href: '/#faq' },
];
