import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { buildPlatformUrl } from "./links";

describe("buildPlatformUrl", () => {
  const originalEnv = process.env.NEXT_PUBLIC_PLATFORM_URL;

  beforeEach(() => {
    process.env.NEXT_PUBLIC_PLATFORM_URL = "https://example.com";
  });

  afterEach(() => {
    process.env.NEXT_PUBLIC_PLATFORM_URL = originalEnv;
  });

  it("joins the platform URL with a leading-slash path", () => {
    expect(buildPlatformUrl("/signup")).toBe("https://example.com/signup");
  });

  it("normalizes a path missing the leading slash", () => {
    expect(buildPlatformUrl("submit")).toBe("https://example.com/submit");
  });

  it("strips a trailing slash from the configured base URL", () => {
    process.env.NEXT_PUBLIC_PLATFORM_URL = "https://example.com/";
    expect(buildPlatformUrl("/gallery")).toBe("https://example.com/gallery");
  });
});
