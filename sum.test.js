import sum from "./sum.js";

describe("test for sum fnx", () => {
    test("test for post numbers", () => {
        expect(sum(4,2)).toBe(6);
    });

    test("test for neg numbers", () => {
        expect(sum(-1,-6)).toBe(-7);
    });
})