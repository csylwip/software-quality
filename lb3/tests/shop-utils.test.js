import {
    describe,
    expect,
    test,
} from 'vitest';

import {
    calculateDiscount,
    validateQuantity,
    getShippingCost,
} from '../src/shop-utils.js';

describe('calculateDiscount', () => {
    test(
        'returns 90 for price 100 and discount 10%',
        () => {
            // Arrange
            const price = 100;
            const percent = 10;

            // Act
            const result = calculateDiscount(
                price,
                percent
            );

            // Assert
            expect(result).toBe(90);
        }
    );

    test.for([
        { price: 100, percent: 0, expected: 100 },
        { price: 100, percent: 100, expected: 0 },
        { price: 0, percent: 10, expected: 0 },
    ])(
        'returns $expected for price $price and discount $percent%',
        ({ price, percent, expected }) => {
            const result = calculateDiscount(price, percent);
            expect(result).toBe(expected);
        }
    );

    test('throws error for negative price', () => {
        // Arrange
        const price = -10;
        const percent = 10;

        // Act + Assert
        expect(() => calculateDiscount(price, percent))
            .toThrow('Price must be a non-negative number');
    });

    test('throws error for non-finite price', () => {
        const price = NaN;
        expect(() => calculateDiscount(price, 10))
            .toThrow('Price must be a non-negative number');
    });

    test.for([
        { percent: -1 },
        { percent: 101 },
        { percent: Infinity },
    ])('throws error for discount $percent', ({ percent }) => {
        expect(() => calculateDiscount(100, percent))
            .toThrow('Discount must be between 0 and 100');
    });
});

describe('validateQuantity', () => {
    test.for([
        { quantity: 0, expected: false },
        { quantity: 1, expected: true },
        { quantity: 2, expected: true },
        { quantity: 9, expected: true },
        { quantity: 10, expected: true },
        { quantity: 11, expected: false },
        { quantity: 1.5, expected: false },
    ])(
        'validateQuantity($quantity) returns $expected',
        ({ quantity, expected }) => {
            const result = validateQuantity(quantity);
            expect(result).toBe(expected);
        }
    );
});

describe('getShippingCost', () => {
    test.for([
        { total: 0, expected: 100 },
        { total: 999, expected: 100 },
        { total: 1000, expected: 0 },
        { total: 1001, expected: 0 },
    ])('returns $expected for total $total', ({ total, expected }) => {
        const result = getShippingCost(total);
        expect(result).toBe(expected);
    });

    test.for([
        { total: -1 },
        { total: Infinity },
    ])('throws error for total $total', ({ total }) => {
        expect(() => getShippingCost(total))
            .toThrow('Total must be a non-negative number');
    });
});
