import { add } from "../core/add";

describe("Test add", () => {
  it("Should add number properly", () => {
    const val = add(1, 2);
    expect(val).toBe(3);
  });
});
