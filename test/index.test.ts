import { describe, expect, it } from "vitest";
import { greet } from "../src";

describe("greet", () => {
  it("greets by name", () => {
    expect(greet("World")).toBe("Hello, World!");
  });
});
