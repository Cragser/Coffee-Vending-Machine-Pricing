import { z } from 'zod';
export const SweetenerSchema = z.enum(['None', 'Sugar', 'Sugar Alternative']);
export class Sweetener {
    constructor(value) {
        this.value = SweetenerSchema.parse(value);
    }
}
