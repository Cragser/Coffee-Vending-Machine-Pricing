import { z } from 'zod';
import { SizeSchema } from '../options/size';
import { CreamerSchema } from '../options/creamer';
import { SweetenerSchema } from '../options/sweetener';
export const CoffeeInputSchema = z.object({
    size: SizeSchema,
    creamer: CreamerSchema,
    sweetener: SweetenerSchema,
});
