import { NextRequest, NextResponse } from "next/server";
import { initiateDeepCall } from "@/lib/deepcall";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await initiateDeepCall(body?.customer, body?.locationId);
    return NextResponse.json(result, { status: result.status });
  } catch (error) {
    console.error("Click-to-call route error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong while initiating the call." },
      { status: 500 },
    );
  }
}
