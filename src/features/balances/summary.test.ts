import { describe, expect, it } from 'vitest';
import type { Balances } from '../../domain';
import { balancesSummary } from './summary';

const fam = (net: number) => ({ paid: 0, share: 0, sent: 0, received: 0, net });

describe('balancesSummary', () => {
  const families = [
    { id: 'A', name: 'Anna’s family', upiId: 'anna@okicici' },
    { id: 'R', name: 'Ravi’s family', upiId: null },
    { id: 'S', name: 'Sara’s family', upiId: null },
  ];

  it('lists payments with UPI IDs, every balance, the total and the time', () => {
    const balances: Balances = { A: fam(375050), R: fam(-230000), S: fam(-145050) };
    const text = balancesSummary({
      tripName: 'Ooty trip',
      asOf: '7 Dec, 9:10 pm',
      totalPaise: 1755000,
      families,
      balances,
      payments: [
        { fromFamilyId: 'R', toFamilyId: 'A', amountPaise: 230000 },
        { fromFamilyId: 'S', toFamilyId: 'A', amountPaise: 145050 },
      ],
    });
    expect(text).toBe(
      [
        '*Ooty trip: who owes whom*',
        'As of 7 Dec, 9:10 pm · total spent ₹17,550',
        '',
        '*To settle up (2 payments)*',
        '1. Ravi’s family pays Anna’s family *₹2,300*',
        '    UPI: anna@okicici',
        '2. Sara’s family pays Anna’s family *₹1,450.50*',
        '    UPI: anna@okicici',
        '',
        '*Balances*',
        'Anna’s family gets back ₹3,750.50',
        'Ravi’s family owes ₹2,300',
        'Sara’s family owes ₹1,450.50',
        '',
        '_From Trip Planner_',
      ].join('\n'),
    );
  });

  it('says everyone is settled when nothing is owed', () => {
    const text = balancesSummary({
      tripName: 'Ooty trip',
      asOf: '8 Dec, 10:00 am',
      totalPaise: 1755000,
      families,
      balances: { A: fam(0), R: fam(0), S: fam(0) },
      payments: [],
    });
    expect(text).toContain('*Everyone is settled* 🎉');
    expect(text).not.toContain('UPI:');
    expect(text).toContain('Sara’s family is settled');
  });
});
