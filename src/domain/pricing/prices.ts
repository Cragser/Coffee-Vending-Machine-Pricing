import type { SizeOption } from '../options/size';
import type { CreamerOption } from '../options/creamer';
import type { SweetenerOption } from '../options/sweetener';

export const SIZE_PRICE_CENTS: Record<SizeOption, number> = {
  Small: 100,
  Medium: 150,
  Large: 200,
};

export const CREAMER_PRICE_CENTS: Record<CreamerOption, number> = {
  None: 0,
  Dairy: 25,
  'Non-Dairy': 50,
};

export const SWEETENER_PRICE_CENTS: Record<SweetenerOption, number> = {
  None: 0,
  Sugar: 20,
  'Sugar Alternative': 50,
};

export function basePriceCents(size: SizeOption): number {
  return SIZE_PRICE_CENTS[size];
}

export function addOnPriceCents(creamer: CreamerOption, sweetener: SweetenerOption): number {
  return CREAMER_PRICE_CENTS[creamer] + SWEETENER_PRICE_CENTS[sweetener];
}

export function totalPriceCents(
  size: SizeOption,
  creamer: CreamerOption,
  sweetener: SweetenerOption,
): number {
  return basePriceCents(size) + addOnPriceCents(creamer, sweetener);
}
