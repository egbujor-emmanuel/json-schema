import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Exhaustive tests, like the one that checks codePointLengthIsWithin
    // against codePointLength, make over 100,000 assertions. That takes
    // longer than the 5 second default on slower machines, such as Windows.
    testTimeout: 30000
  }
});
