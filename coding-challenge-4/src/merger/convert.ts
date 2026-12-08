// Owner: B (Merger and Distance). AC-06, AC-07.
import { notImplemented } from '../core/notImplemented.js';
import type { Checked, DataSet, Order, ResolvedAddress } from '../types.js';

export interface ResolvedPair {
  from: ResolvedAddress;
  to: ResolvedAddress;
}

/**
 * Before the merger date: keep the old addresses (no conversion), locality = district.
 * From the merger date: convert both to the new format, locality = ward.
 * Rejects UNKNOWN_WARD / UNKNOWN_NEW_ADDRESS, checking `from` before `to`.
 */
export function resolveAddresses(_order: Order, _data: DataSet): Checked<ResolvedPair> {
  return notImplemented('merger/convert.resolveAddresses');
}
