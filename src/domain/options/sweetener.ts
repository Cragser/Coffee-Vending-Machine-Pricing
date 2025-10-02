import { z } from 'zod';

export const SweetenerSchema = z.enum(['None', 'Sugar', 'Sugar Alternative']);
export type SweetenerOption = z.infer<typeof SweetenerSchema>;

export class Sweetener {
  public readonly value: SweetenerOption;

  constructor(value: SweetenerOption) {
    this.value = SweetenerSchema.parse(value);
  }
}
