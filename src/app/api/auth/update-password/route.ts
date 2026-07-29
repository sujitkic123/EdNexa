import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
    try {
        const { email, otp, newPassword } = await req.json();

        if (!email || !otp || !newPassword) {
            return NextResponse.json({
                success: false,
                error: "All fields are required"
            }, { status: 400 });
        }

        // Verify OTP again (extra security)
        const { data: resetRecord, error: findError } = await supabase
            .from('password_resets')
            .select('*')
            .eq('email', email)
            .eq('otp', otp)
            .eq('used', true)
            .order('created_at', { ascending: false })
            .limit(1)
            .single();

        if (findError || !resetRecord) {
            return NextResponse.json({
                success: false,
                error: "Invalid or expired OTP"
            }, { status: 400 });
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // Update password in users table
        const { error: updateError } = await supabase
            .from('users')
            .update({ password: hashedPassword })
            .eq('email', email);

        if (updateError) {
            console.error("Error updating password:", updateError);
            return NextResponse.json({
                success: false,
                error: "Failed to update password"
            }, { status: 500 });
        }

        // Delete all reset records for this email
        await supabase
            .from('password_resets')
            .delete()
            .eq('email', email);

        return NextResponse.json({
            success: true,
            message: "Password updated successfully"
        });
    } catch (error) {
        console.error("Update password error:", error);
        return NextResponse.json({
            success: false,
            error: "Failed to update password"
        }, { status: 500 });
    }
}