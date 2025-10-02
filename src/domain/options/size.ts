import { z } from 'zod';

export const SizeSchema = z.enum(['Small', 'Medium', 'Large']);
export type SizeOption = z.infer<typeof SizeSchema>;

export class Size {
  public readonly value: SizeOption;

  constructor(value: SizeOption) {
    this.value = SizeSchema.parse(value);
  }
}
