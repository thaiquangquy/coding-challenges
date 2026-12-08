// Owner: C (Dispatch and Service). AC-05.
import { notImplemented } from '../core/notImplemented.js';
import type { Checked, DataSet, IsoDate, ResolvedAddress, Vehicle } from '../types.js';

export interface DispatchRequest {
  /** Province before the merger is the old one; dispatch maps it to the hub of the pickup day. */
  origin: ResolvedAddress;
  vehicle: Vehicle;
  chargeable_g: number;
  created_at: IsoDate;
  transit_days: number;
  extra_days: number;
}

export interface Dispatched {
  pickup_date: IsoDate;
  promised_date: IsoDate;
}

/** Per hub, per day kg already taken in this run. Opaque to everyone but dispatch. */
export interface CapacityLedger {
  readonly kind: 'capacity-ledger';
}

export function createLedger(_data: DataSet): CapacityLedger {
  return { kind: 'capacity-ledger' };
}

/** First day from created_at with room at the hub of that day; TOO_HEAVY is the last check. */
export function dispatch(
  _ledger: CapacityLedger,
  _req: DispatchRequest,
  _data: DataSet,
): Checked<Dispatched> {
  return notImplemented('dispatch/capacity.dispatch');
}
