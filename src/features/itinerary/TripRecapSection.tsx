import { Link } from 'react-router';
import type { Trip } from '../trips/model';
import { Card, EmptyState, SectionHeader } from '../../components/ui';
import { dayLabel, type ItineraryItem } from './model';
import { tripRecap } from './recap';

/** Replaces "Coming up" on the Trip page once the trip is over: a look back, day by day. */
export function TripRecapSection({ trip, items }: { trip: Trip; items: ItineraryItem[] }) {
  const recap = tripRecap(items, trip.startDate, trip.endDate, trip.expectedKm);
  const stats: [string, string][] = [
    ['Days', String(recap.days)],
    ['Places', String(recap.places)],
    ['Distance', recap.km != null ? `${recap.km.toLocaleString('en-IN')} km` : '—'],
    ['Plans', String(recap.plans)],
  ];

  return (
    <section data-testid="trip-recap">
      <SectionHeader
        title="Trip recap"
        subtitle="Where you went, day by day"
        action={
          <Link
            to="/itinerary"
            className="rounded-xl px-3 py-2 text-sm font-medium text-teal-700 hover:bg-teal-50"
          >
            See full itinerary
          </Link>
        }
      />
      <Card className="!p-0">
        <dl className="grid grid-cols-4 divide-x divide-slate-100 border-b border-slate-100">
          {stats.map(([label, value]) => (
            <div key={label} className="px-2 py-4 text-center">
              <dt className="text-xs font-medium tracking-wide text-slate-500 uppercase">
                {label}
              </dt>
              <dd className="mt-1 text-lg font-semibold text-slate-900 tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        {recap.byDay.length === 0 ? (
          <div className="p-4">
            <EmptyState>No plans were added to the itinerary.</EmptyState>
          </div>
        ) : (
          <ol className="divide-y divide-slate-100">
            {recap.byDay.map((d) => (
              <li key={d.day} className="px-4 py-3" data-testid="recap-day">
                <p className="text-sm font-medium text-slate-900">
                  {dayLabel(d.day, trip.startDate)}
                </p>
                <p className="text-sm text-slate-600">
                  {d.highlights.join(', ')}
                  {d.more > 0 && <span className="text-slate-500"> +{d.more} more</span>}
                </p>
              </li>
            ))}
          </ol>
        )}
      </Card>
    </section>
  );
}
