// Owner: A (Pricing). AC-04.
import { notImplemented } from '../core/notImplemented.js';
import type { DataSet, Order, Reason } from '../types.js';

/**
 * Input checks, in this order, each on both addresses before the next runs:
 * NO_PRICE_BOARD, UNKNOWN_PROVINCE, MISSING_DISTRICT (only before the merger), BAD_WEIGHT, BAD_DIMENSIONS.
 * Returns the first failing reason, or null when the order passes.
 */
export function validateInput(_order: Order, _data: DataSet): Reason | null {
  return notImplemented('pricing/validate.validateInput');
}
