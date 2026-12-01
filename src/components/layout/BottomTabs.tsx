import { NavLink } from 'react-router';
import { NAV_ITEMS } from './nav';
import { NavBadge } from './NavBadge';
import { badgeLabel } from './badgeLabel';
import { useUnseenExpenses } from '../../features/expenses/useUnseen';

/**
 * Phone navigation (< lg): a floating, frosted tab bar in the style of current iPhone apps. It sits
 * above the home indicator (safe area), and the current tab rests on a soft highlight. Hidden on
 * wide screens, where the sidebar takes over.
 */
export function BottomTabs() {
  const { count: unseen } = useUnseenExpenses();
  return (
    <nav
      aria-label="Main"
      data-testid="bottom-tabs"
      className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] z-20 mx-auto max-w-md rounded-full bg-white/50 p-1.5 shadow-lg ring-1 shadow-slate-900/10 ring-white/60 backdrop-blur-2xl backdrop-saturate-200 lg:hidden"
    >
      <ul className="flex">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => {
          const count = to === '/expenses' ? unseen : 0;
          return (
            <li key={to} className="flex-1">
              <NavLink
                to={to}
                end={end}
                aria-label={badgeLabel(label, count)}
                className={({ isActive }) =>
                  `flex flex-col items-center gap-0.5 rounded-full py-1.5 text-[11px] font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-900/[0.07] text-teal-700'
                      : 'text-slate-700 active:bg-slate-900/5'
                  }`
                }
              >
                <span className="relative">
                  <Icon className="h-6 w-6" />
                  <NavBadge count={count} className="absolute -top-1 left-4" />
                </span>
                {label}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
