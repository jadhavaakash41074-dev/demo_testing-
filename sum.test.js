import { jest } from "@jest/globals";
import sum from "./sum.js";
describe("Sum function tests", () => {
    test("Adding two numbers 2+3 ", () => {
        expect(sum(2, 3)).toBe(5);
    });

    test("Adding negative numbers -2 + -3", () => {
        expect(sum(-2, -3)).toBe(-5);
    });
})