export const SIZE_PRICE_CENTS = {
    Small: 100,
    Medium: 150,
    Large: 200,
};
export const CREAMER_PRICE_CENTS = {
    None: 0,
    Dairy: 25,
    'Non-Dairy': 50,
};
export const SWEETENER_PRICE_CENTS = {
    None: 0,
    Sugar: 20,
    'Sugar Alternative': 50,
};
export function basePriceCents(size) {
    return SIZE_PRICE_CENTS[size];
}
export function addOnPriceCents(creamer, sweetener) {
    return CREAMER_PRICE_CENTS[creamer] + SWEETENER_PRICE_CENTS[sweetener];
}
export function totalPriceCents(size, creamer, sweetener) {
    return basePriceCents(size) + addOnPriceCents(creamer, sweetener);
}
