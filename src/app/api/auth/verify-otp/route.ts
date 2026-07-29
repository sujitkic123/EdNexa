import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
    try {
        const { email, otp } = await req.json();

        if (!email || !otp) {
            return NextResponse.json({
                success: false,
                error: "Email and OTP are required"
            }, { status: 400 });
        }

        // Find the OTP record
        const { data: resetRecord, error: findError } = await supabase
            .from('password_resets')
            .select('*')
            .eq('email', email)
            .eq('otp', otp)
            .eq('used', false)
            .gte('expires_at', new Date().toISOString())
            .order('created_at', { ascending: false })
            .limit(1)
            .single();

        if (findError || !resetRecord) {
            return NextResponse.json({
                success: false,
                error: "Invalid or expired OTP"
            }, { status: 400 });
        }

        // Mark OTP as used
        await supabase
            .from('password_resets')
            .update({ used: true })
            .eq('id', resetRecord.id);

        return NextResponse.json({
            success: true,
            message: "OTP verified successfully"
        });
    } catch (error) {
        console.error("Verify OTP error:", error);
        return NextResponse.json({
            success: false,
            error: "Failed to verify OTP"
        }, { status: 500 });
    }
}