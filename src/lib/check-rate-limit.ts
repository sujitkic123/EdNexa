// lib/check-rate-limit.ts
import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "./rate-limit";

export function checkRateLimit(req: NextRequest) {
    const ip =
        req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
        req.headers.get("x-real-ip") ||
        "unknown";

    if (!rateLimit(ip)) {
        return NextResponse.json(
            {
                success: false,
                error: "Too many requests. Please try again after a minute.",
            },
            { status: 429 }
        );
    }

    return null;
}

//   use to any api
// import { checkRateLimit } from "@/lib/check-rate-limit";

// export async function POST(req: NextRequest) {
//   const blocked = checkRateLimit(req);

//   if (blocked) return blocked;

//   // API logic
// }