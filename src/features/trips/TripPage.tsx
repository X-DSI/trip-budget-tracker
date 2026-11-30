import { Link } from 'react-router';
import { useAuth } from '../auth/AuthProvider';
import { useActiveTrip } from './ActiveTripProvider';
import { useFamilies, useInvites, useMembers } from './trips.data';
import { isOrganizer, type Trip } from './model';
import { ComingUpSection } from '../itinerary/ComingUpSection';
import { useItinerary } from '../itinerary/itinerary.data';
import { FamiliesSection } from './FamiliesSection';
import { InviteSection, PeopleSection } from './PeopleSection';
import { NoTripCard } from './NoTripCard';
import { formatDateRange, tripLength } from '../../lib/dates';
import { YourFamilyCard } from './YourFamilyCard';
import { useScrollToHash } from '../../lib/useScrollToHash';
import { useMinuteClock } from '../../lib/useMinuteClock';
import { tripPhase } from '../dashboard/phase';
import { TripRecapSection } from '../itinerary/TripRecapSection';

export function TripPage() {
  const { user } = useAuth();
  const { trip, loading } = useActiveTrip();
  if (loading && !trip) return <p className="text-slate-500">Loading your trip…</p>;
  if (!trip || !user) return <NoTripCard />;
  return <TripDetails key={trip.id} trip={trip} uid={user.uid} />;
}

function TripDetails({ trip, uid }: { trip: Trip; uid: string }) {
  const canEdit = isOrganizer(trip, uid);
  const itinerary = useItinerary(trip.id);
  const families = useFamilies(trip.id);
  const members = useMembers(trip.id);
  const invites = useInvites(trip.id, canEdit);
  const me = members.data.find((m) => m.uid === uid);
  const needsFamily = !members.loading && me && !me.familyId;
  useScrollToHash();
  // Once the last day is over, the page looks back instead of ahead.
  const now = useMinuteClock();
  const over = tripPhase(trip, now).phase === 'after';

  return (
    <div className="space-y-8">
      <TripHeader trip={trip} canEdit={canEdit} over={over} />

      {needsFamily && (
        <p
          className="rounded-2xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-200"
          role="status"
        >
          Pick your family under <strong>Your family</strong> so your expenses count for the right
          family.
        </p>
      )}

      <div className="grid gap-8 lg:grid-cols-2">
        {over ? (
          <TripRecapSection trip={trip} items={itinerary.data} />
        ) : (
          <ComingUpSection trip={trip} items={itinerary.data} canEdit={canEdit} />
        )}
        <FamiliesSection
          trip={trip}
          families={families.data}
          members={members.data}
          canEdit={canEdit}
          uid={uid}
        />
        <PeopleSection
          trip={trip}
          members={members.data}
          families={families.data}
          canEdit={canEdit}
          uid={uid}
        />
        <div className="space-y-8">
          <YourFamilyCard
            trip={trip}
            families={families.data}
            members={members.data}
            uid={uid}
            canEdit={canEdit}
          />
          {canEdit && (
            <InviteSection trip={trip} invites={invites.data} members={members.data} uid={uid} />
          )}
        </div>
      </div>
    </div>
  );
}

function TripHeader({ trip, canEdit, over }: { trip: Trip; canEdit: boolean; over: boolean }) {
  const days = trip.startDate && trip.endDate ? tripLength(trip.startDate, trip.endDate) : null;
  return (
    <div
      className={`rounded-3xl bg-gradient-to-br p-6 text-white shadow-sm lg:p-8 ${
        over ? 'from-teal-700 via-teal-600 to-amber-500' : 'from-teal-600 to-teal-800'
      }`}
      data-testid="trip-hero"
    >
      {over && (
        <p className="mb-3 text-2xl font-semibold lg:text-3xl" data-testid="trip-over">
          Hope you had a great trip!
        </p>
      )}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-2xl font-semibold break-words lg:text-3xl" data-testid="trip-name">
            {trip.name}
          </h2>
          {trip.destination && <p className="mt-1 text-teal-50">{trip.destination}</p>}
        </div>
        {canEdit && (
          <Link
            to="/trip/edit"
            className="shrink-0 rounded-xl bg-white/15 px-3 py-2 text-sm font-medium hover:bg-white/25"
          >
            Edit
          </Link>
        )}
      </div>
      <p className="mt-4 text-sm text-teal-100">
        {formatDateRange(trip.startDate, trip.endDate)}
        {days != null && ` · ${days} day${days === 1 ? '' : 's'}`}
      </p>
      {over ? (
        <>
          <p className="mt-3 max-w-prose text-sm text-teal-50">
            Thanks for travelling together. Settle up whenever you're ready.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              to="/money/budget"
              className="rounded-xl bg-white/15 px-3 py-2 text-sm font-medium hover:bg-white/25"
            >
              Where the money went
            </Link>
            <Link
              to="/money/balances"
              className="rounded-xl bg-white px-3 py-2 text-sm font-medium text-teal-800 hover:bg-teal-50"
            >
              Settle up
            </Link>
          </div>
        </>
      ) : (
        trip.notes && (
          <p className="mt-3 max-w-prose text-sm whitespace-pre-line text-teal-50">{trip.notes}</p>
        )
      )}
    </div>
  );
}
