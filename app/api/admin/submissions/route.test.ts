// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Submission } from "@/lib/types";

const sample: Submission[] = [
  {
    type: "viewer",
    leaderName: "관람객",
    phone: "01098765432",
    email: "viewer@example.com",
    affiliation: "일반",
    consent: true,
    id: "1",
    createdAt: new Date().toISOString(),
    status: "submitted",
  },
];

vi.mock("@/lib/store", () => ({
  getSubmissionStore: () => ({
    add: async () => {},
    list: async () => sample,
  }),
}));

const { GET } = await import("./route");

function getRequest(token?: string) {
  const url = new URL("http://localhost/api/admin/submissions");
  if (token !== undefined) url.searchParams.set("token", token);
  return new Request(url);
}

describe("GET /api/admin/submissions", () => {
  const originalToken = process.env.ADMIN_AUTH_TOKEN;

  beforeEach(() => {
    process.env.ADMIN_AUTH_TOKEN = "secret-token";
  });

  afterEach(() => {
    process.env.ADMIN_AUTH_TOKEN = originalToken;
  });

  it("returns 401 when token is missing", async () => {
    const response = await GET(getRequest());
    expect(response.status).toBe(401);
  });

  it("returns 401 when token is incorrect", async () => {
    const response = await GET(getRequest("wrong-token"));
    expect(response.status).toBe(401);
  });

  it("returns 200 and the submission list when token matches", async () => {
    const response = await GET(getRequest("secret-token"));
    expect(response.status).toBe(200);
    const json = await response.json();
    expect(json).toEqual(sample);
  });
});
