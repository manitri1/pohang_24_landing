import { NextResponse } from "next/server";
import { getSubmissionStore } from "@/lib/store";

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token");
  const expectedToken = process.env.ADMIN_AUTH_TOKEN;

  if (!expectedToken || token !== expectedToken) {
    return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  }

  const submissions = await getSubmissionStore().list();
  return NextResponse.json(submissions, { status: 200 });
}
