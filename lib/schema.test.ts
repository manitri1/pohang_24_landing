import { describe, expect, it } from "vitest";
import { submissionSchema } from "./schema";

const validPresenter = {
  type: "presenter" as const,
  teamName: "몽쉘야호",
  leaderName: "황고은",
  phone: "01012345678",
  email: "team@example.com",
  affiliation: "포항공대",
  title: "포항 24시 로컬 콘텐츠",
  summary: "200자 이내 발표 요약입니다.",
  fileUrl: "https://drive.google.com/file/d/abc",
  consent: true as const,
};

const validViewer = {
  type: "viewer" as const,
  leaderName: "관람객",
  phone: "01098765432",
  email: "viewer@example.com",
  affiliation: "일반",
  consent: true as const,
};

describe("submissionSchema", () => {
  it("accepts a valid presenter submission", () => {
    const result = submissionSchema.safeParse(validPresenter);
    expect(result.success).toBe(true);
  });

  it("accepts a valid viewer submission", () => {
    const result = submissionSchema.safeParse(validViewer);
    expect(result.success).toBe(true);
  });

  it("rejects an invalid email format", () => {
    const result = submissionSchema.safeParse({
      ...validViewer,
      email: "notanemail",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a summary longer than 200 characters", () => {
    const result = submissionSchema.safeParse({
      ...validPresenter,
      summary: "a".repeat(201),
    });
    expect(result.success).toBe(false);
  });

  it("rejects when consent is false", () => {
    const result = submissionSchema.safeParse({
      ...validViewer,
      consent: false,
    });
    expect(result.success).toBe(false);
  });

  it("rejects a presenter submission missing the title field", () => {
    const { title: _title, ...withoutTitle } = validPresenter;
    const result = submissionSchema.safeParse(withoutTitle);
    expect(result.success).toBe(false);
  });

  it("rejects a phone number containing non-digit characters", () => {
    const result = submissionSchema.safeParse({
      ...validViewer,
      phone: "010-1234-5678",
    });
    expect(result.success).toBe(false);
  });
});
