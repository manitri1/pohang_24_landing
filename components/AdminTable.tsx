"use client";

import { useState } from "react";
import type { Submission } from "@/lib/types";

export default function AdminTable() {
  const [token, setToken] = useState("");
  const [submissions, setSubmissions] = useState<Submission[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const loadSubmissions = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `/api/admin/submissions?token=${encodeURIComponent(token)}`,
      );
      if (!response.ok) {
        setSubmissions(null);
        setError("토큰이 올바르지 않거나 접근 권한이 없습니다.");
        return;
      }
      setSubmissions((await response.json()) as Submission[]);
    } catch {
      setError("목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-content px-4 py-16 sm:px-6">
      <h1 className="text-2xl font-bold">제출 목록 관리</h1>
      <form onSubmit={loadSubmissions} className="mt-6 flex max-w-md gap-3">
        <label htmlFor="admin-token" className="sr-only">
          관리자 토큰
        </label>
        <input
          id="admin-token"
          type="password"
          aria-label="관리자 토큰"
          placeholder="ADMIN_AUTH_TOKEN 입력"
          value={token}
          onChange={(event) => setToken(event.target.value)}
          className="w-full rounded-lg border border-black/15 px-4 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-brand/30"
        />
        <button
          type="submit"
          disabled={isLoading || token.length === 0}
          className="inline-flex h-12 shrink-0 items-center justify-center rounded-lg bg-brand px-5 font-semibold text-white disabled:cursor-not-allowed disabled:bg-black/20"
        >
          {isLoading ? "조회 중..." : "조회"}
        </button>
      </form>

      {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}

      {submissions ? (
        <div className="mt-8 overflow-x-auto rounded-xl border border-black/10">
          <table className="min-w-full divide-y divide-black/10 text-sm">
            <thead className="bg-black/5 text-left">
              <tr>
                <th className="px-4 py-3">유형</th>
                <th className="px-4 py-3">이름/팀</th>
                <th className="px-4 py-3">연락처</th>
                <th className="px-4 py-3">이메일</th>
                <th className="px-4 py-3">제출일시</th>
                <th className="px-4 py-3">상태</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {submissions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-6 text-center text-brand-navy/60">
                    등록된 제출이 없습니다.
                  </td>
                </tr>
              ) : (
                submissions.map((submission) => (
                  <tr key={submission.id}>
                    <td className="px-4 py-3">
                      {submission.type === "presenter" ? "발표자" : "일반참관"}
                    </td>
                    <td className="px-4 py-3">
                      {submission.type === "presenter"
                        ? submission.teamName
                        : submission.leaderName}
                    </td>
                    <td className="px-4 py-3">{submission.phone}</td>
                    <td className="px-4 py-3">{submission.email}</td>
                    <td className="px-4 py-3">
                      {new Date(submission.createdAt).toLocaleString("ko-KR")}
                    </td>
                    <td className="px-4 py-3">{submission.status}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
