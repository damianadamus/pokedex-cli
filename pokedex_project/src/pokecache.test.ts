import {describe, expect, test} from "vitest";
import {Cache} from "./pokecache.js";

describe("Cache", () => {
    test("adds and retrieves values", () => {
        const cache = new Cache(1000);

        cache.add("test", "hello");

        const result = cache.get<string>("test");

        expect(result).toBe("hello");

        cache.stopReapLoop();
    });


    test("returns undefined for missing values", () => {
        const cache = new Cache(1000);

        const result = cache.get<string>("missing");

        expect(result).toBeUndefined();

        cache.stopReapLoop();
    });
});