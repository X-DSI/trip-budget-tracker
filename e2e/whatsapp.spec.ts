import { expect, test } from '@playwright/test';
import { signIn } from './helpers';
import { addFamily, createTrip, openAddExpense, pickMyFamily } from './trip-helpers';

test('the balances summary copies and opens WhatsApp with who owes whom @whatsapp', async ({
  page,
  context,
}, testInfo) => {
  const suffix = `${testInfo.project.name}-${testInfo.retry}`;
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  // Take the WhatsApp-link path on every device (headless phones may offer a share sheet), and
  // don't actually load WhatsApp.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', { value: undefined, configurable: true });
  });
  await context.route('https://wa.me/**', (route) => route.fulfill({ body: 'WhatsApp' }));

  await signIn(page, `wa-${suffix}`, 'Wendy WhatsApp');
  await createTrip(page, `WhatsApp trip ${suffix}`);
  // Family A, with a UPI ID for being paid back.
  await page.getByRole('button', { name: 'Add family' }).first().click();
  const famSheet = page.getByRole('dialog');
  await famSheet.getByLabel('Family name').fill('Family A');
  await famSheet.getByLabel('UPI ID').fill('familya@okicici');
  await famSheet.getByRole('button', { name: 'Add family' }).click();
  await expect(famSheet).toBeHidden();
  await addFamily(page, 'Family B', 2);
  await pickMyFamily(page, 'Family A');

  const sheet = await openAddExpense(page);
  await sheet.getByLabel('Amount (₹)').fill('3000');
  await sheet.getByLabel('What for').fill('Hotel advance');
  await sheet.getByText('Equal per family', { exact: true }).click();
  await sheet.getByRole('button', { name: 'Add expense' }).click();
  await expect(page.getByTestId('expense-list')).toContainText('Hotel advance');
  await expect(page.getByTestId('pending-sync')).toBeHidden({ timeout: 15_000 });

  await page.getByRole('link', { name: 'Money' }).first().click();
  await expect(page).toHaveURL('/money/balances');

  await page.getByTestId('copy-summary').click();
  await expect(page.getByTestId('copy-status')).toHaveText('Copied. Paste it in the group.');
  const text = await page.evaluate(() => navigator.clipboard.readText());
  expect(text).toMatch(new RegExp(`^\\*WhatsApp trip ${suffix}: who owes whom\\*\\n`));
  expect(text).toContain('total spent ₹3,000');
  expect(text).toContain('1. Family B pays Family A *₹1,500*\n    UPI: familya@okicici');
  expect(text).toContain('Family A gets back ₹1,500');
  expect(text).toContain('Family B owes ₹1,500');

  const [popup] = await Promise.all([
    page.waitForEvent('popup'),
    page.getByTestId('share-whatsapp').click(),
  ]);
  const url = new URL(popup.url());
  expect(url.origin + url.pathname).toBe('https://wa.me/');
  // Same message (the "as of" minute may tick between the two clicks).
  const shared = url.searchParams.get('text') ?? '';
  expect(shared.split('\n').slice(2)).toEqual(text.split('\n').slice(2));
});
