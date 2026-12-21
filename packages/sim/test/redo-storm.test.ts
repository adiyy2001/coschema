import { describe, expect, it } from 'vitest';
import { runScenario } from '../src/run-scenario';
import type { Scenario } from '../src/scenario';
import labelOrder from './fixtures/redo-storm-label-order.json';
import splitItems from './fixtures/redo-storm-split-items.json';

describe('redo storm regressions', () => {
  it.each([
    ['a redone label character whose old neighbours were redone into one item', labelOrder],
    ['the hub merging deleted items that the clients keep split', splitItems],
  ])('converges after %s', (_name, scenario) => {
    const result = runScenario(scenario as Scenario);
    expect(result.failures).toEqual([]);
    expect(result.ok).toBe(true);
  });
});
