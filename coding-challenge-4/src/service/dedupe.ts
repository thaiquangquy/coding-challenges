// Owner: C (Dispatch and Service). AC-08.
import { notImplemented } from '../core/notImplemented.js';
import type { QuoteLine } from '../types.js';

/** First output line per order_id in this run. */
export interface DedupeStore {
  get(orderId: string): QuoteLine | undefined;
  remember(line: QuoteLine): void;
}

export function createDedupeStore(): DedupeStore {
  return {
    get: () => notImplemented('service/dedupe.get'),
    remember: () => notImplemented('service/dedupe.remember'),
  };
}
