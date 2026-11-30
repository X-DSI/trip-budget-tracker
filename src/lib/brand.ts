// Which face the app wears. The live project gets the real logo and name; every other build (the
// test site, PR previews, local and e2e builds) gets the test logo and "Trip Planner Test", so
// nobody mistakes the test app for the real one. Pure, so vite.config.ts can use it at build time.

export const LIVE_PROJECT_ID = 'x-dsi-trip-budget';

export interface Brand {
  test: boolean;
  /** Installed app name and page title. */
  name: string;
  /** Under the home-screen icon (keep it short). */
  shortName: string;
  /** Phone status bar in light mode, and the manifest theme colour. */
  statusBar: string;
  /** Appended to icon file names in public/: '' or '-test'. */
  iconSuffix: string;
}

export function brandFor(projectId: string | undefined): Brand {
  return projectId === LIVE_PROJECT_ID
    ? {
        test: false,
        name: 'Trip Planner',
        shortName: 'Trip Planner',
        statusBar: '#0f766e',
        iconSuffix: '',
      }
    : {
        test: true,
        name: 'Trip Planner Test',
        shortName: 'Trip Test',
        statusBar: '#312e81',
        iconSuffix: '-test',
      };
}
