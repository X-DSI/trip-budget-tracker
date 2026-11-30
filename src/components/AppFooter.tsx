import { AUTHOR_URL, REPO_URL, build, channel, versionLabel } from '../lib/version';
import { AppLogo } from './Icons';

const link = 'font-medium text-teal-700 underline-offset-2 hover:underline';

type Layout = 'page' | 'sidebar' | 'about';

const TEST_IDS: Record<Layout, string> = {
  page: 'app-footer',
  sidebar: 'sidebar-footer',
  about: 'about-footer',
};

/**
 * Version and credits.
 * - `page`: small and centred under each screen's content (phones and the sign-in page).
 * - `sidebar`: at the bottom of the desktop navigation.
 * - `about`: the larger sign-off at the end of More, with the logo.
 */
export function AppFooter({
  layout = 'page',
  className = '',
}: {
  layout?: Layout;
  className?: string;
}) {
  const site = channel(build.projectId);
  const about = layout === 'about';
  const align = layout === 'sidebar' ? 'justify-start text-left' : 'justify-center text-center';
  const box = {
    page: 'space-y-1 pt-6 pb-2 text-xs',
    sidebar: 'space-y-1 px-6 py-4 text-xs',
    about: 'flex flex-col items-center gap-2 pt-10 pb-4 text-sm',
  }[layout];
  return (
    <footer className={`text-slate-500 ${box} ${className}`} data-testid={TEST_IDS[layout]}>
      {about && (
        <>
          <AppLogo className="h-16 w-16 drop-shadow-sm" />
          <p className="text-base font-semibold text-slate-900">Trip Planner</p>
        </>
      )}
      <p className={`flex flex-wrap items-center gap-x-2 gap-y-1 ${align}`}>
        <a
          href={REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="tabular-nums hover:underline"
          data-testid="app-version"
        >
          {versionLabel(build)}
        </a>
        {site !== 'live' && (
          <span
            className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900"
            data-testid="site-badge"
          >
            {site === 'test' ? 'Test site' : 'Local build'}
          </span>
        )}
      </p>
      <p className={align}>
        <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className={link}>
          Built
        </a>{' '}
        with{' '}
        <span role="img" aria-label="love" className="text-rose-500">
          ♥
        </span>{' '}
        by{' '}
        <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer" className={link}>
          DSI
        </a>
      </p>
    </footer>
  );
}
