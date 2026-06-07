import { NextRequest, NextResponse } from "next/server";

export function GET(req: NextRequest) {
  const cookie = req.cookies.get('admin-auth')?.value;
  if (cookie === '1') {
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ ok: false }, { status: 401 });
}
