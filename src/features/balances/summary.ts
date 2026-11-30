// The "who owes whom" message for the family WhatsApp group. Pure: built from the same balances
// and suggested payments the Balances screen shows, so the numbers always match.

import { formatINR, type Balances, type Payment } from '../../domain';
import { netLabel } from './model';

interface SummaryFamily {
  id: string;
  name: string;
  upiId: string | null;
}

const money = (paise: number) => formatINR(paise, { alwaysPaise: paise % 100 !== 0 });

export function balancesSummary({
  tripName,
  asOf,
  totalPaise,
  families,
  balances,
  payments,
}: {
  tripName: string;
  /** "30 Nov, 7:14 pm" */
  asOf: string;
  totalPaise: number;
  /** In display order; only these appear under Balances. */
  families: readonly SummaryFamily[];
  balances: Balances;
  payments: readonly Payment[];
}): string {
  const byId = new Map(families.map((f) => [f.id, f]));
  const name = (id: string) => byId.get(id)?.name ?? 'A family';
  const lines = [
    `*${tripName}: who owes whom*`,
    `As of ${asOf} · total spent ${money(totalPaise)}`,
    '',
  ];

  if (payments.length === 0) {
    lines.push('*Everyone is settled* 🎉');
  } else {
    lines.push(`*To settle up (${payments.length} payment${payments.length === 1 ? '' : 's'})*`);
    payments.forEach((p, i) => {
      lines.push(
        `${i + 1}. ${name(p.fromFamilyId)} pays ${name(p.toFamilyId)} *${money(p.amountPaise)}*`,
      );
      const upi = byId.get(p.toFamilyId)?.upiId;
      if (upi) lines.push(`    UPI: ${upi}`);
    });
  }

  lines.push('', '*Balances*');
  for (const f of families) lines.push(`${f.name} ${netLabel(balances[f.id]?.net ?? 0)}`);
  lines.push('', '_From Trip Planner_');
  return lines.join('\n');
}
