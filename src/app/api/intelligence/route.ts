import { NextRequest, NextResponse } from "next/server";
import { runMaterialIntelligence } from "@/lib/intelligence";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const packageId = request.nextUrl.searchParams.get("package") ?? "PKG-042";
  const result = runMaterialIntelligence(packageId);

  return NextResponse.json(result, {
    headers: {
      "Cache-Control": "no-store",
      "X-Taktline-Trace": result.traceId,
    },
  });
}
