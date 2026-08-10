import { z } from "zod";

const phoneRegex = /^0\d{9,10}$/;

const baseFields = {
  leaderName: z.string().trim().min(1, "이름을 입력해 주세요").max(50),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "'-' 없이 숫자만 입력해 주세요 (예: 01012345678)"),
  email: z.string().trim().email("이메일 형식이 올바르지 않습니다"),
  affiliation: z.string().trim().min(1, "소속을 입력해 주세요").max(80),
  consent: z.literal(true, {
    errorMap: () => ({ message: "저작권·초상권 활용 동의가 필요합니다" }),
  }),
};

export const presenterSchema = z.object({
  type: z.literal("presenter"),
  teamName: z.string().trim().min(1, "팀명을 입력해 주세요").max(50),
  ...baseFields,
  title: z.string().trim().min(1, "발표 제목을 입력해 주세요").max(100),
  summary: z
    .string()
    .trim()
    .min(1, "발표 요약을 입력해 주세요")
    .max(200, "발표 요약은 200자 이내로 작성해 주세요"),
  fileUrl: z.string().trim().url("올바른 URL을 입력해 주세요 (Drive/YouTube 링크)"),
});

export const viewerSchema = z.object({
  type: z.literal("viewer"),
  ...baseFields,
});

export const submissionSchema = z.discriminatedUnion("type", [
  presenterSchema,
  viewerSchema,
]);

export type PresenterInput = z.infer<typeof presenterSchema>;
export type ViewerInput = z.infer<typeof viewerSchema>;
export type SubmissionInput = z.infer<typeof submissionSchema>;
