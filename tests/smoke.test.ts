import { expect, test } from "bun:test";
import packageEntry from "../src";

test("exports the package entry point", () => {
    expect(packageEntry).toBeDefined();
});
