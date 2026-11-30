// The look-back summary of an itinerary, shown on the Trip page once the trip is over.

import { sortItems, travelSummary, tripDays, type ItineraryItem } from './model';

export interface DayRecap {
  day: string;
  /** Up to `perDay` plan titles, in order; travel legs come last so places lead. */
  highlights: string[];
  more: number;
}

export interface TripRecap {
  days: number;
  /** Distinct named places (case-insensitive), from plans that aren't travel legs. */
  places: number;
  /** Plans that aren't travel legs. */
  plans: number;
  legs: number;
  km: number | null;
  byDay: DayRecap[];
}

export function tripRecap(
  items: ItineraryItem[],
  startDate: string,
  endDate: string,
  expectedKm: number | null,
  perDay = 3,
): TripRecap {
  const sorted = sortItems(items);
  const stops = sorted.filter((i) => i.kind !== 'travel');
  const places = new Set(
    stops.map((i) => i.place.trim().toLowerCase()).filter((p) => p.length > 0),
  );
  const days = tripDays(startDate, endDate);
  const byDay = days
    .map((day) => {
      const list = sorted.filter((i) => i.day === day);
      const ordered = [
        ...list.filter((i) => i.kind !== 'travel'),
        ...list.filter((i) => i.kind === 'travel'),
      ];
      return {
        day,
        highlights: ordered.slice(0, perDay).map((i) => i.title),
        more: Math.max(0, ordered.length - perDay),
      };
    })
    .filter((d) => d.highlights.length > 0);
  return {
    days: days.length,
    places: places.size,
    plans: stops.length,
    legs: sorted.length - stops.length,
    km: travelSummary(items, expectedKm).totalKm,
    byDay,
  };
}
