import { z } from 'zod';
export const CreamerSchema = z.enum(['None', 'Dairy', 'Non-Dairy']);
export class Creamer {
    constructor(value) {
        this.value = CreamerSchema.parse(value);
    }
}
