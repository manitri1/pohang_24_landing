import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { JsonFileSubmissionStore } from "./store";
import type { Submission } from "./types";

describe("JsonFileSubmissionStore", () => {
  let tmpDir: string;
  let filePath: string;
  let store: JsonFileSubmissionStore;

  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "pohang247-store-"));
    filePath = path.join(tmpDir, "nested", "submissions.json");
    store = new JsonFileSubmissionStore(filePath);
  });

  afterEach(async () => {
    await fs.rm(tmpDir, { recursive: true, force: true });
  });

  const makeSubmission = (
    overrides: Partial<Pick<Submission, "id" | "createdAt" | "status">> = {},
  ): Submission => ({
    type: "viewer",
    leaderName: "관람객",
    phone: "01098765432",
    email: "viewer@example.com",
    affiliation: "일반",
    consent: true,
    id: "test-id",
    createdAt: new Date().toISOString(),
    status: "submitted",
    ...overrides,
  });

  it("returns an empty list when no file exists yet", async () => {
    const result = await store.list();
    expect(result).toEqual([]);
  });

  it("persists an added submission and returns it from list()", async () => {
    const submission = makeSubmission();
    await store.add(submission);

    const result = await store.list();
    expect(result).toHaveLength(1);
    expect(result[0]).toMatchObject(submission);
  });

  it("appends multiple submissions in order", async () => {
    await store.add(makeSubmission({ id: "1" }));
    await store.add(makeSubmission({ id: "2" }));

    const result = await store.list();
    expect(result.map((s) => s.id)).toEqual(["1", "2"]);
  });
});
