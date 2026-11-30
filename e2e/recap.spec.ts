import { expect, test } from '@playwright/test';
import { signIn } from './helpers';
import { addPlan, createTrip, istDate, setDates } from './trip-helpers';

test('after the last day the Trip page shows a recap instead of what’s coming up @recap', async ({
  page,
}, testInfo) => {
  const suffix = `${testInfo.project.name}-${testInfo.retry}`;
  await signIn(page, `recap-${suffix}`, 'Rita Recap');
  await createTrip(page, `Recap trip ${suffix}`);

  // Before it ends: Coming up, no recap.
  await page.getByRole('link', { name: 'Trip', exact: true }).first().click();
  await expect(page.getByTestId('coming-up')).toBeVisible();
  await expect(page.getByTestId('trip-over')).toHaveCount(0);

  // Move the trip into the past, then fill in what happened.
  await setDates(page, istDate(-5), istDate(-3));
  await expect(page.getByTestId('pending-sync')).toBeHidden({ timeout: 15_000 });
  await addPlan(page, { kind: 'Travel', title: 'Drive up', mode: 'Car', km: '280', time: '06:00' });
  await addPlan(page, {
    kind: 'Sightseeing',
    title: 'Botanical Garden',
    place: 'Ooty',
    time: '11:00',
  });
  await addPlan(page, { kind: 'Food', title: 'Lunch', place: 'Hotel Saravana', time: '13:00' });
  await addPlan(page, { kind: 'Sightseeing', title: 'Lake', place: 'Ooty Lake', time: '16:00' });
  await addPlan(page, { kind: 'Sightseeing', title: 'Peak', place: 'Doddabetta', day: 1 });
  await expect(page.getByTestId('pending-sync')).toBeHidden({ timeout: 15_000 });

  await page.getByRole('link', { name: 'Trip', exact: true }).first().click();
  await expect(page.getByTestId('trip-over')).toHaveText('Hope you had a great trip!');
  await expect(page.getByTestId('coming-up')).toHaveCount(0);
  const recap = page.getByTestId('trip-recap');
  await expect(recap).toContainText('Days3');
  await expect(recap).toContainText('Places4');
  await expect(recap).toContainText('280 km');
  const days = recap.getByTestId('recap-day');
  await expect(days).toHaveCount(2);
  await expect(days.nth(0)).toContainText('Day 1');
  await expect(days.nth(0)).toContainText('Botanical Garden, Lunch, Lake +1 more');
  await expect(days.nth(1)).toContainText('Peak');

  await page.getByTestId('trip-hero').getByRole('link', { name: 'Settle up' }).click();
  await expect(page).toHaveURL('/money/balances');
});
