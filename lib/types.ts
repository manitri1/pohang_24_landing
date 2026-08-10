import type { SubmissionInput } from "./schema";

export type SubmissionStatus = "submitted" | "reviewed";

export type Submission = SubmissionInput & {
  id: string;
  createdAt: string;
  status: SubmissionStatus;
};
