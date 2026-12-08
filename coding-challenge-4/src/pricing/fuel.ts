// Owner: A (Pricing). AC-03.
import { notImplemented } from '../core/notImplemented.js';
import type { DataSet, IsoDate, Vehicle } from '../types.js';

/** Steps of 1,000 VND above the reference, capped, rounded down. Fuel board by order date. */
export function surcharge(_base: number, _vehicle: Vehicle, _date: IsoDate, _data: DataSet): number {
  return notImplemented('pricing/fuel.surcharge');
}

/** base + surcharge, rounded to the nearest 1,000 VND, half up. */
export function total(_base: number, _surcharge: number): number {
  return notImplemented('pricing/fuel.total');
}
