/* eslint-disable @typescript-eslint/no-explicit-any */
import { calculateCoffeePriceFormatted } from '../src/services/coffee-vending-machine.service';

describe('Coffee pricing', () => {
  it('small, no creamer, no sweetener -> $1', () => {
    const price = calculateCoffeePriceFormatted({
      size: 'Small',
      creamer: 'None',
      sweetener: 'None',
    });
    expect(price).toBe('$1');
  });

  it('large, non-dairy creamer, sugar alternative -> $3', () => {
    const price = calculateCoffeePriceFormatted({
      size: 'Large',
      creamer: 'Non-Dairy',
      sweetener: 'Sugar Alternative',
    });
    expect(price).toBe('$3');
  });

  it('medium, dairy creamer, sugar -> $1.95', () => {
    const price = calculateCoffeePriceFormatted({
      size: 'Medium',
      creamer: 'Dairy',
      sweetener: 'Sugar',
    });
    expect(price).toBe('$1.95');
  });

  it.each([
    [{ size: 'Small', creamer: 'Non-Dairy', sweetener: 'Sugar' } as const, '$1.70'],
    [{ size: 'Large', creamer: 'None', sweetener: 'Sugar' } as const, '$2.20'],
    [{ size: 'Medium', creamer: 'None', sweetener: 'None' } as const, '$1.50'],
    [{ size: 'Large', creamer: 'None', sweetener: 'None' } as const, '$2'],
  ])('combination %j -> %s', (input, expected) => {
    expect(calculateCoffeePriceFormatted(input)).toBe(expected);
  });

  // Invalid inputs
  it('small, invalid creamer, no sweetener -> throws', () => {
    expect(() =>
      calculateCoffeePriceFormatted({
        size: 'Small',
        creamer: 'Invalid' as any,
        sweetener: 'None',
      }),
    ).toThrow();
  });

  it('invalid size -> throws', () => {
    expect(() =>
      calculateCoffeePriceFormatted({
        size: 'Tiny' as any,
        creamer: 'None',
        sweetener: 'None',
      }),
    ).toThrow();
  });

  it('invalid sweetener -> throws', () => {
    expect(() =>
      calculateCoffeePriceFormatted({
        size: 'Small',
        creamer: 'None',
        sweetener: 'Honey' as any,
      }),
    ).toThrow();
  });

  it('missing property -> throws', () => {
    expect(() =>
      calculateCoffeePriceFormatted({
        size: 'Small',
        creamer: 'None',
      } as any),
    ).toThrow();
  });

  it('wrong types -> throws', () => {
    expect(() =>
      calculateCoffeePriceFormatted({
        size: 123 as any,
        creamer: null as any,
        sweetener: {} as any,
      }),
    ).toThrow();
  });
});
