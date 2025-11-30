import { NextResponse } from "next/server";

let policies: any[] = [];

export async function GET() {
    return NextResponse.json(policies);
}

export async function POST(req: Request) {
    policies = await req.json();
    return NextResponse.json({ status: "ok" });
}
