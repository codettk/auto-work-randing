import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { inquiries } from "@/lib/schema";

interface ContactBody {
  name: string;
  contact: string;
  channel?: string;
  hasPlan?: string;
  problem: string;
}

export async function POST(req: NextRequest) {
  try {
    const body: ContactBody = await req.json();

    const { name, contact, channel, hasPlan, problem } = body;

    if (!name?.trim() || !contact?.trim() || !problem?.trim()) {
      return NextResponse.json({ error: "필수 항목이 누락되었습니다." }, { status: 400 });
    }

    await db.insert(inquiries).values({
      name: name.trim(),
      contact: contact.trim(),
      channel: channel ?? "이메일",
      hasPlan: hasPlan ?? "없음",
      problem: problem.trim(),
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("[contact] insert error:", err);
    return NextResponse.json({ error: "서버 오류가 발생했습니다." }, { status: 500 });
  }
}
