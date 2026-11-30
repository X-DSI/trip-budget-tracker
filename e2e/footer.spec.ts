import { expect, test } from '@playwright/test';
import { signIn } from './helpers';

test('every screen shows the version and the credits @more', async ({ page }, testInfo) => {
  const desktop = testInfo.project.name === 'desktop';
  // e2e builds aren't the live project, so they wear the test app's name and icon.
  await page.goto('/signin');
  await expect(page).toHaveTitle('Trip Planner Test');
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', '/favicon-test.svg');
  await signIn(page, `footer-${testInfo.project.name}-${testInfo.retry}`, 'Fay Footer');

  for (const path of ['/', '/expenses']) {
    await page.goto(path);
    // Phones: under each screen's content. Desktop: at the bottom of the sidebar.
    const footer = page.getByTestId(desktop ? 'sidebar-footer' : 'app-footer');
    await expect(footer).toBeVisible();
    await expect(page.getByTestId(desktop ? 'app-footer' : 'sidebar-footer')).toBeHidden();
    await expect(footer.getByTestId('app-version')).toHaveText(
      /^v\d+\.\d+\.\d+ · \w+ · \d{1,2} \w{3} \d{4}$/,
    );
    await expect(footer.getByTestId('site-badge')).toHaveText('Local build');
    await expect(footer.getByRole('link', { name: 'Built' })).toHaveAttribute(
      'href',
      'https://github.com/X-DSI/trip-budget-tracker',
    );
    await expect(footer.getByRole('link', { name: 'DSI' })).toHaveAttribute(
      'href',
      'https://github.com/X-DSI',
    );
  }

  // More ends with a larger sign-off: logo, name, version and credits, on phones and desktop.
  await page.goto('/more');
  const about = page.getByTestId('about-footer');
  await expect(about).toBeVisible();
  await expect(about.getByTestId('about-name')).toHaveText('Trip Planner Test');
  const description = about.getByTestId('about-description');
  await expect(description).toContainText('share the costs');
  await expect(description).toContainText('This is the test app');
  await expect(about.getByTestId('app-version')).toHaveText(/^v\d+\.\d+\.\d+ · \w+ · /);
  await expect(about.getByRole('link', { name: 'DSI' })).toHaveAttribute(
    'href',
    'https://github.com/X-DSI',
  );
  if (!desktop) await expect(page.getByTestId('app-footer')).toHaveCount(0);
});
