import { z } from 'zod';
import { SizeSchema, type SizeOption } from '../options/size';
import { CreamerSchema, type CreamerOption } from '../options/creamer';
import { SweetenerSchema, type SweetenerOption } from '../options/sweetener';

export const CoffeeInputSchema = z.object({
  size: SizeSchema,
  creamer: CreamerSchema,
  sweetener: SweetenerSchema,
});

export type CoffeeInput = {
  size: SizeOption;
  creamer: CreamerOption;
  sweetener: SweetenerOption;
};
