import { describe, expect, it } from 'vitest';
import { brandFor } from './brand';

describe('brandFor', () => {
  it('gives the live project the real name, colour and icons', () => {
    expect(brandFor('x-dsi-trip-budget')).toEqual({
      test: false,
      name: 'Trip Planner',
      shortName: 'Trip Planner',
      statusBar: '#0f766e',
      iconSuffix: '',
    });
  });

  it('marks every other build as the test app', () => {
    for (const id of ['x-dsi-trip-budget-dev', 'demo-trip-budget', '', undefined]) {
      expect(brandFor(id)).toMatchObject({
        test: true,
        name: 'Trip Planner Test',
        iconSuffix: '-test',
      });
    }
  });
});
