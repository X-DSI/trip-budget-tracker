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
      className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] z-20 mx-auto max-w-md rounded-[1.75rem] bg-white/75 p-1.5 shadow-lg ring-1 shadow-slate-900/10 ring-slate-900/10 backdrop-blur-xl backdrop-saturate-150 lg:hidden"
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
                  `flex flex-col items-center gap-0.5 rounded-[1.375rem] py-1.5 text-[11px] font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-900/[0.06] text-teal-700'
                      : 'text-slate-600 active:bg-slate-900/5'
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
