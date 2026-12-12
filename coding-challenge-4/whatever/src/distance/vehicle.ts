// Owner: B (Merger and Distance). AC-10.
import { notImplemented } from '../core/notImplemented.js';
import type { Checked, DataSet, IsoDate, Lane, ResolvedAddress, Vehicle } from '../types.js';

export interface VehicleChoice {
  vehicle: Vehicle;
  /** null before the distance rule starts. */
  distance_km: number | null;
  /** One day per full extra_day_km of the distance; 0 before the rule starts. */
  extra_days: number;
}

/**
 * Before roads.json effective_from: the lane's vehicle, no distance, no extra days.
 * From it: shortest route between depots decides the vehicle; NO_ROUTE when none.
 */
export function chooseVehicle(
  _lane: Lane,
  _from: ResolvedAddress,
  _to: ResolvedAddress,
  _date: IsoDate,
  _data: DataSet,
): Checked<VehicleChoice> {
  return notImplemented('distance/vehicle.chooseVehicle');
}
