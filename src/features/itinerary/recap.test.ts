import { describe, expect, it } from 'vitest';
import type { ItineraryItem } from './model';
import { tripRecap } from './recap';

let n = 0;
const item = (over: Partial<ItineraryItem>): ItineraryItem => ({
  id: `i${++n}`,
  day: '2026-12-04',
  time: null,
  kind: 'sightseeing',
  title: 'Somewhere',
  place: '',
  notes: '',
  mode: null,
  vehicles: null,
  km: null,
  order: n,
  ...over,
});

describe('tripRecap', () => {
  const items = [
    item({
      kind: 'travel',
      title: 'Drive to Ooty',
      mode: 'car',
      vehicles: 2,
      km: 280,
      time: '06:00',
    }),
    item({ kind: 'food', title: 'Breakfast', place: 'Hotel Saravana', time: '09:00' }),
    item({ title: 'Botanical Garden', place: 'Botanical Garden, Ooty', time: '11:00' }),
    item({ kind: 'stay', title: 'Check in', place: 'botanical garden, ooty ', time: '14:00' }),
    item({ title: 'Lake', place: 'Ooty Lake', time: '16:00' }),
    item({ day: '2026-12-05', title: 'Doddabetta', place: 'Doddabetta Peak' }),
    item({ day: '2026-12-07', kind: 'travel', title: 'Drive home', km: 300 }),
  ];
  const r = tripRecap(items, '2026-12-04', '2026-12-07', 650);

  it('counts days, places, plans, legs and km', () => {
    expect(r).toMatchObject({ days: 4, places: 4, plans: 5, legs: 2, km: 580 });
  });

  it('gives each day with plans up to three highlights, places first, and the rest as more', () => {
    expect(r.byDay).toEqual([
      { day: '2026-12-04', highlights: ['Breakfast', 'Botanical Garden', 'Check in'], more: 2 },
      { day: '2026-12-05', highlights: ['Doddabetta'], more: 0 },
      { day: '2026-12-07', highlights: ['Drive home'], more: 0 },
    ]);
  });

  it('falls back to the trip estimate when no leg has km, and copes with no plans', () => {
    const empty = tripRecap([], '2026-12-04', '2026-12-05', 650);
    expect(empty).toMatchObject({ days: 2, places: 0, plans: 0, legs: 0, km: 650, byDay: [] });
  });
});
