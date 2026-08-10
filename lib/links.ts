/**
 * Pohang_24_7(실제 콘테스트 플랫폼) 경로를 절대 URL로 만든다.
 * 이 랜딩 사이트는 등록/제출을 직접 처리하지 않고 전부 플랫폼으로 아웃바운드 링크한다.
 */
export function buildPlatformUrl(path: string): string {
  const platformUrl = process.env.NEXT_PUBLIC_PLATFORM_URL ?? "https://pohang247.example";
  const base = platformUrl.replace(/\/+$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalizedPath}`;
}
