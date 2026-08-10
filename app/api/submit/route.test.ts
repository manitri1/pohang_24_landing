// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Submission } from "@/lib/types";

const added: Submission[] = [];

vi.mock("@/lib/store", () => ({
  getSubmissionStore: () => ({
    add: async (submission: Submission) => {
      added.push(submission);
    },
    list: async () => added,
  }),
}));

const { POST } = await import("./route");

const validViewer = {
  type: "viewer",
  leaderName: "관람객",
  phone: "01098765432",
  email: "viewer@example.com",
  affiliation: "일반",
  consent: true,
};

function postRequest(body: unknown) {
  return new Request("http://localhost/api/submit", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("POST /api/submit", () => {
  beforeEach(() => {
    added.length = 0;
  });

  it("returns 200 and a submissionId for a valid viewer submission", async () => {
    const response = await POST(postRequest(validViewer));
    expect(response.status).toBe(200);

    const json = await response.json();
    expect(json.status).toBe("submitted");
    expect(typeof json.submissionId).toBe("string");
    expect(added).toHaveLength(1);
  });

  it("returns 400 with field details for an invalid email", async () => {
    const response = await POST(postRequest({ ...validViewer, email: "notanemail" }));
    expect(response.status).toBe(400);

    const json = await response.json();
    expect(json.error).toBe("VALIDATION_ERROR");
    expect(json.details.some((d: { field: string }) => d.field === "email")).toBe(true);
    expect(added).toHaveLength(0);
  });

  it("returns 400 when consent is missing", async () => {
    const { consent: _consent, ...withoutConsent } = validViewer;
    const response = await POST(postRequest(withoutConsent));
    expect(response.status).toBe(400);
    expect(added).toHaveLength(0);
  });
});
