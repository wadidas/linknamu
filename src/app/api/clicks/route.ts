import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { getClickCounts, getClicksCollection } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  const counts = await getClickCounts();
  if (!counts) {
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 503 });
  }
  return NextResponse.json(counts);
}

export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  // 등록된 링크만 집계해서 임의의 키가 쌓이지 않도록 합니다.
  if (typeof id !== "string" || !profile.links.some((link) => link.id === id)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const clicks = await getClicksCollection();
    if (!clicks) {
      return NextResponse.json({ error: "MONGODB_URI가 설정되지 않았습니다." }, { status: 503 });
    }
    const result = await clicks.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return NextResponse.json({ id, count: result?.count ?? 1 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return NextResponse.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
