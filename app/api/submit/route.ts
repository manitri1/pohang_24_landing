import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { submissionSchema } from "@/lib/schema";
import { getSubmissionStore } from "@/lib/store";
import type { Submission } from "@/lib/types";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "VALIDATION_ERROR", message: "요청 본문이 올바른 JSON이 아닙니다" },
      { status: 400 },
    );
  }

  const parsed = submissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "VALIDATION_ERROR",
        message: "요청 값이 유효하지 않습니다",
        details: parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          issue: issue.message,
        })),
      },
      { status: 400 },
    );
  }

  const submission: Submission = {
    ...parsed.data,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    status: "submitted",
  };

  await getSubmissionStore().add(submission);

  return NextResponse.json(
    { submissionId: submission.id, status: submission.status },
    { status: 200 },
  );
}
