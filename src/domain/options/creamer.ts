import { z } from 'zod';

export const CreamerSchema = z.enum(['None', 'Dairy', 'Non-Dairy']);
export type CreamerOption = z.infer<typeof CreamerSchema>;

export class Creamer {
  public readonly value: CreamerOption;

  constructor(value: CreamerOption) {
    this.value = CreamerSchema.parse(value);
  }
}
