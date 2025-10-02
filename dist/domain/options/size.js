import { z } from 'zod';
export const SizeSchema = z.enum(['Small', 'Medium', 'Large']);
export class Size {
    constructor(value) {
        this.value = SizeSchema.parse(value);
    }
}
