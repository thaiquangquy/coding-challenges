// Owner: A (Pricing). AC-01.
import { notImplemented } from '../core/notImplemented.js';
import type { Lane, ResolvedAddress } from '../types.js';

/** Same province? same region? same locality? `localityKey` already holds district or ward. */
export function laneOf(_from: ResolvedAddress, _to: ResolvedAddress): Lane {
  return notImplemented('pricing/lane.laneOf');
}
