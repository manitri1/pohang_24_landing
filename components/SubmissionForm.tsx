"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { submissionSchema } from "@/lib/schema";

type ParticipantType = "presenter" | "viewer";

type FormValues = {
  type: ParticipantType;
  teamName: string;
  leaderName: string;
  phone: string;
  email: string;
  affiliation: string;
  title: string;
  summary: string;
  fileUrl: string;
  consent: boolean;
};

const defaultValues: FormValues = {
  type: "presenter",
  teamName: "",
  leaderName: "",
  phone: "",
  email: "",
  affiliation: "",
  title: "",
  summary: "",
  fileUrl: "",
  consent: false,
};

function buildPayload(values: FormValues) {
  if (values.type === "presenter") {
    return {
      type: "presenter" as const,
      teamName: values.teamName,
      leaderName: values.leaderName,
      phone: values.phone,
      email: values.email,
      affiliation: values.affiliation,
      title: values.title,
      summary: values.summary,
      fileUrl: values.fileUrl,
      consent: values.consent,
    };
  }
  return {
    type: "viewer" as const,
    leaderName: values.leaderName,
    phone: values.phone,
    email: values.email,
    affiliation: values.affiliation,
    consent: values.consent,
  };
}

export default function SubmissionForm() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<FormValues>({ defaultValues, mode: "onBlur" });

  const type = watch("type");
  const summary = watch("summary");
  const consent = watch("consent");

  const onSubmit = async (values: FormValues) => {
    setSubmitError(null);
    clearErrors();

    const payload = buildPayload(values);
    const parsed = submissionSchema.safeParse(payload);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof FormValues | undefined;
        if (field) setError(field, { message: issue.message });
      }
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      if (response.ok) {
        if (typeof window !== "undefined" && "gtag" in window) {
          (window as unknown as { gtag: (...args: unknown[]) => void }).gtag(
            "event",
            "submit_success",
          );
        }
        router.push("/thank-you");
        return;
      }

      const body = await response.json().catch(() => null);
      if (body?.details) {
        for (const detail of body.details as { field: string; issue: string }[]) {
          const field = detail.field as keyof FormValues;
          setError(field, { message: detail.issue });
        }
      } else {
        setSubmitError("제출 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
      }
    } catch {
      setSubmitError("네트워크 오류로 제출하지 못했습니다. 연결을 확인해 주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "mt-1 w-full rounded-lg border border-black/15 px-4 py-3 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/30";
  const labelClass = "text-sm font-semibold text-brand-navy";
  const errorClass = "mt-1 text-sm text-red-600";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm sm:p-8"
    >
      <fieldset className="mb-6">
        <legend className={labelClass}>참가 유형</legend>
        <div className="mt-2 grid grid-cols-2 gap-3">
          {(["presenter", "viewer"] as const).map((value) => (
            <label
              key={value}
              className={`flex cursor-pointer items-center justify-center rounded-lg border px-4 py-3 text-sm font-semibold transition-colors ${
                type === value
                  ? "border-brand bg-brand/10 text-brand"
                  : "border-black/15 text-brand-navy/70"
              }`}
            >
              <input
                type="radio"
                value={value}
                {...register("type")}
                className="sr-only"
              />
              {value === "presenter" ? "발표자로 등록" : "일반 참관 등록"}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        {type === "presenter" ? (
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="teamName">
              팀명
            </label>
            <input
              id="teamName"
              aria-label="팀명"
              className={inputClass}
              {...register("teamName", { required: type === "presenter" })}
            />
            {errors.teamName ? <p className={errorClass}>{errors.teamName.message}</p> : null}
          </div>
        ) : null}

        <div>
          <label className={labelClass} htmlFor="leaderName">
            {type === "presenter" ? "대표자명" : "이름"}
          </label>
          <input
            id="leaderName"
            aria-label={type === "presenter" ? "대표자명" : "이름"}
            className={inputClass}
            {...register("leaderName", { required: true })}
          />
          {errors.leaderName ? <p className={errorClass}>{errors.leaderName.message}</p> : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="phone">
            연락처
          </label>
          <input
            id="phone"
            aria-label="연락처"
            inputMode="numeric"
            placeholder="01012345678"
            className={inputClass}
            {...register("phone", { required: true })}
          />
          {errors.phone ? <p className={errorClass}>{errors.phone.message}</p> : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="email">
            이메일
          </label>
          <input
            id="email"
            type="email"
            aria-label="이메일"
            className={inputClass}
            {...register("email", { required: true })}
          />
          {errors.email ? <p className={errorClass}>{errors.email.message}</p> : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="affiliation">
            소속
          </label>
          <input
            id="affiliation"
            aria-label="소속"
            className={inputClass}
            {...register("affiliation", { required: true })}
          />
          {errors.affiliation ? (
            <p className={errorClass}>{errors.affiliation.message}</p>
          ) : null}
        </div>

        {type === "presenter" ? (
          <>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="title">
                발표 제목
              </label>
              <input
                id="title"
                aria-label="발표 제목"
                className={inputClass}
                {...register("title", { required: type === "presenter" })}
              />
              {errors.title ? <p className={errorClass}>{errors.title.message}</p> : null}
            </div>

            <div className="sm:col-span-2">
              <div className="flex items-center justify-between">
                <label className={labelClass} htmlFor="summary">
                  발표 요약
                </label>
                <span className="text-xs text-brand-navy/50">
                  {(summary ?? "").length}/200
                </span>
              </div>
              <textarea
                id="summary"
                aria-label="발표 요약"
                rows={4}
                maxLength={200}
                className={inputClass}
                {...register("summary", { required: type === "presenter" })}
              />
              {errors.summary ? <p className={errorClass}>{errors.summary.message}</p> : null}
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="fileUrl">
                발표 파일 링크 (Drive / YouTube 비공개)
              </label>
              <input
                id="fileUrl"
                aria-label="발표 파일 링크"
                placeholder="https://drive.google.com/..."
                className={inputClass}
                {...register("fileUrl", { required: type === "presenter" })}
              />
              {errors.fileUrl ? <p className={errorClass}>{errors.fileUrl.message}</p> : null}
            </div>
          </>
        ) : null}
      </div>

      <label className="mt-6 flex items-start gap-3 text-sm text-brand-navy/80">
        <input
          type="checkbox"
          aria-label="저작권 초상권 활용 동의"
          className="mt-1 h-5 w-5 shrink-0 rounded border-black/30"
          {...register("consent", { required: true })}
        />
        <span>
          본인은 주최측이 사진·영상·저작물을 행사 홍보 목적으로 사용하는 것에 동의합니다.
          미성년자는 법정대리인 동의가 필요합니다.
        </span>
      </label>
      {errors.consent ? <p className={errorClass}>{errors.consent.message}</p> : null}

      {submitError ? <p className={`${errorClass} mt-4`}>{submitError}</p> : null}

      <button
        type="submit"
        disabled={isSubmitting || !consent}
        className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-brand px-6 text-base font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-black/20 sm:w-auto"
      >
        {isSubmitting ? "제출 중..." : "등록/제출하기"}
      </button>
    </form>
  );
}
