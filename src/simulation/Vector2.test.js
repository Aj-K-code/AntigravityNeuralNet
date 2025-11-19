import { Vector2 } from './Vector2';

// Simple test suite for Vector2 class
// Can be run with any standard test runner (Jest, Vitest, Mocha)

describe('Vector2', () => {
    test('constructor initializes x and y', () => {
        const v = new Vector2(3, 4);
        expect(v.x).toBe(3);
        expect(v.y).toBe(4);
    });

    test('add modifies vector in place', () => {
        const v1 = new Vector2(1, 2);
        const v2 = new Vector2(3, 4);
        v1.add(v2);
        expect(v1.x).toBe(4);
        expect(v1.y).toBe(6);
    });

    test('sub modifies vector in place', () => {
        const v1 = new Vector2(10, 10);
        const v2 = new Vector2(3, 4);
        v1.sub(v2);
        expect(v1.x).toBe(7);
        expect(v1.y).toBe(6);
    });

    test('mult scales vector', () => {
        const v = new Vector2(2, 3);
        v.mult(2);
        expect(v.x).toBe(4);
        expect(v.y).toBe(6);
    });

    test('mag calculates magnitude correctly', () => {
        const v = new Vector2(3, 4);
        expect(v.mag()).toBe(5); // 3-4-5 triangle
    });

    test('normalize makes unit vector', () => {
        const v = new Vector2(10, 0);
        v.normalize();
        expect(v.x).toBe(1);
        expect(v.y).toBe(0);
        expect(v.mag()).toBe(1);
    });

    test('limit caps magnitude', () => {
        const v = new Vector2(10, 0);
        v.limit(5);
        expect(v.x).toBe(5);
        expect(v.y).toBe(0);
        expect(v.mag()).toBe(5);
    });

    test('dist calculates distance between vectors', () => {
        const v1 = new Vector2(0, 0);
        const v2 = new Vector2(3, 4);
        expect(v1.dist(v2)).toBe(5);
    });

    test('static random returns vector within bounds', () => {
        const v = Vector2.random(100, 100);
        expect(v.x).toBeGreaterThanOrEqual(0);
        expect(v.x).toBeLessThanOrEqual(100);
        expect(v.y).toBeGreaterThanOrEqual(0);
        expect(v.y).toBeLessThanOrEqual(100);
    });
});
