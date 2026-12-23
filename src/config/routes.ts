/**
 * Example routes for the map. They show how a journey is put together and are
 * labelled as illustrative wherever they appear. They are not company routes.
 * Coordinates are [longitude, latitude].
 */
export type Point = [number, number];

export interface Route {
  id: string;
  mode: string;
  from: { code: string; name: string; at: Point; side?: 'left' | 'right' };
  to: { code: string; name: string; at: Point; side?: 'left' | 'right' };
  /** Points between the ends. Leave empty to draw a great circle. */
  via: Point[];
  marks: { name: string; at: Point; side?: 'left' | 'right' }[];
  /** Map window as [x, y, width, height] in map units. */
  view: [number, number, number, number];
  legs: { stage: string; detail: string }[];
}

export const routes: Route[] = [
  {
    id: 'sea',
    mode: 'Sea',
    from: { code: 'LKCMB', name: 'Colombo', at: [79.85, 6.95], side: 'right' },
    to: { code: 'NLRTM', name: 'Rotterdam', at: [4.1, 51.95], side: 'right' },
    via: [
      [72, 8.5], [52, 13.2], [43.4, 12.6], [38, 20], [32.55, 29.9], [32.3, 31.5], [25, 33.8], [11.5, 37.4],
      [0, 36.9], [-5.6, 35.95], [-9.8, 37.5], [-9.9, 43.6], [-5.6, 48.8], [1.4, 50.9],
    ],
    marks: [
      { name: 'Suez Canal', at: [32.55, 30.2], side: 'right' },
      { name: 'Gibraltar', at: [-5.6, 35.95], side: 'left' },
    ],
    view: [480, 60, 480, 270],
    legs: [
      { stage: 'Collection', detail: 'Truck to the port of loading' },
      { stage: 'Export clearance', detail: 'Declaration and terminal receipt' },
      { stage: 'Sea leg', detail: 'Through Suez and the Mediterranean' },
      { stage: 'Import clearance', detail: 'Entry, duties and release' },
      { stage: 'Delivery', detail: 'Truck, rail or barge inland' },
    ],
  },
  {
    id: 'air',
    mode: 'Air',
    from: { code: 'FRA', name: 'Frankfurt', at: [8.57, 50.03], side: 'right' },
    to: { code: 'JFK', name: 'New York', at: [-73.78, 40.64], side: 'left' },
    via: [],
    marks: [],
    view: [270, 20, 400, 225],
    legs: [
      { stage: 'Collection', detail: 'Truck to the airport cargo shed' },
      { stage: 'Screening', detail: 'Security check and build-up on pallets' },
      { stage: 'Air leg', detail: 'Freighter or passenger aircraft hold' },
      { stage: 'Import clearance', detail: 'Entry, duties and release' },
      { stage: 'Delivery', detail: 'Direct truck to the consignee' },
    ],
  },
  {
    id: 'road',
    mode: 'Road',
    from: { code: 'TRIST', name: 'Istanbul', at: [28.9, 41.05], side: 'right' },
    to: { code: 'DEHAM', name: 'Hamburg', at: [10, 53.55], side: 'left' },
    via: [[23.3, 42.7], [20.5, 44.8], [19.05, 47.5], [14.4, 50.1]],
    marks: [
      { name: 'Belgrade', at: [20.5, 44.8], side: 'left' },
      { name: 'Prague', at: [14.4, 50.1], side: 'left' },
    ],
    view: [560, 65, 213, 120],
    legs: [
      { stage: 'Collection', detail: 'Loaded and sealed at your site' },
      { stage: 'Border documents', detail: 'Transit papers opened' },
      { stage: 'Road leg', detail: 'Driver hours and rest stops planned in' },
      { stage: 'Import clearance', detail: 'Transit closed and goods released' },
      { stage: 'Delivery', detail: 'Same truck, no transfer' },
    ],
  },
];
