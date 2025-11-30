import { NextResponse } from "next/server";

let mappingFile = {
    mappingFileString: JSON.stringify({ sampleKey: "sampleValue" }),
};

export async function GET() {
    return NextResponse.json(mappingFile);
}

export async function POST(req: Request) {
    const body = await req.json();
    mappingFile = body;
    return NextResponse.json({ status: "ok" });
}
