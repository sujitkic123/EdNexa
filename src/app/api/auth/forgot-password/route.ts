import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
// import { generateOTP } from "@/lib/mailer";
// import { sendOTP } from "@/lib/sendOtp";


export async function POST(req: NextRequest) {
    try {
        const { email } = await req.json();

        if (!email) {
            return NextResponse.json({
                success: false,
                error: "Email is required"
            }, { status: 400 });
        }

        // Check if user exists in Supabase Auth
        const { data: authUser, error: authError } = await supabase.auth
            .admin
            .listUsers();
        
        const userExists = authUser?.users?.some(u => u.email === email);
        
        if (!userExists) {
            return NextResponse.json({
                success: false,
                error: "No account found with this email"
            }, { status: 404 });
        }

        // Generate OTP
        // const otp = generateOTP();
        const expiresAt = new Date();
        expiresAt.setMinutes(expiresAt.getMinutes() + 10);

        // Save OTP to Supabase
        const { error: insertError } = await supabase
            .from('password_resets')
            .insert({
                email,
                // otp,
                expires_at: expiresAt.toISOString(),
                used: false
            });

        if (insertError) {
            console.error("Error saving OTP:", insertError);
            return NextResponse.json({
                success: false,
                error: "Failed to save OTP"
            }, { status: 500 });
        }

        // Send OTP via email
        // await sendOTP(email, otp);

        return NextResponse.json({
            success: true,
            message: "OTP sent successfully"
        });
    } catch (error) {
        console.error("Forgot password error:", error);
        return NextResponse.json({
            success: false,
            error: "Failed to send OTP"
        }, { status: 500 });
    }
}