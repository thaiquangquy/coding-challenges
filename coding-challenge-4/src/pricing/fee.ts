// Owner: A (Pricing). AC-02.
import { notImplemented } from '../core/notImplemented.js';
import type { FeesFile, Lane, Order } from '../types.js';

/** max(weight_g, volume_g), volume_g = l x w x h / 5 rounded up. Call only after validateInput. */
export function chargeableWeight(_order: Order): number {
  return notImplemented('pricing/fee.chargeableWeight');
}

/** first_block for the first block, plus per_extra_block for every started extra block. */
export function baseFee(_lane: Lane, _chargeable_g: number, _fees: FeesFile): number {
  return notImplemented('pricing/fee.baseFee');
}
