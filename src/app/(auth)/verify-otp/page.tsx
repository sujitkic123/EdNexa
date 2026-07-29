"use client";

import { useState, Suspense, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { QrCode, Shield, Loader2, ArrowLeft, CheckCircle } from "lucide-react";

function VerifyOTPForm() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [resendCooldown, setResendCooldown] = useState(0);
    const router = useRouter();
    const searchParams = useSearchParams();
    const email = searchParams.get("email") || "";

    useEffect(() => {
        if (resendCooldown > 0) {
            const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [resendCooldown]);

    const handleChange = (index: number, value: string) => {
        if (value.length > 1) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto-focus next input
        if (value && index < 5) {
            const nextInput = document.getElementById(`otp-${index + 1}`);
            if (nextInput) nextInput.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            const prevInput = document.getElementById(`otp-${index - 1}`);
            if (prevInput) prevInput.focus();
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const otpValue = otp.join("");

        if (otpValue.length !== 6) {
            setError("Please enter the complete 6-digit OTP");
            setLoading(false);
            return;
        }

        try {
            const response = await fetch("/api/auth/verify-otp", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, otp: otpValue }),
            });

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.error || "Invalid OTP");
            }

            setSuccess(true);
            // Redirect to reset password page
            setTimeout(() => {
                router.push(`/reset-password?email=${encodeURIComponent(email)}&otp=${otpValue}`);
            }, 2000);
        } catch (err: any) {
            setError(err.message || "Failed to verify OTP. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleResendOTP = async () => {
        if (resendCooldown > 0) return;
        
        setResendCooldown(60);
        try {
            const response = await fetch("/api/auth/forgot-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            const result = await response.json();

            if (result.success) {
                setError("");
                // Show success message
                const successDiv = document.createElement('div');
                successDiv.className = 'mb-4 p-4 bg-green-50 border border-green-200 rounded-xl';
                successDiv.innerHTML = '<p className="text-sm text-green-600 font-medium">New OTP sent successfully!</p>';
                const errorContainer = document.querySelector('.error-container');
                if (errorContainer) {
                    errorContainer.innerHTML = '';
                    errorContainer.appendChild(successDiv);
                    setTimeout(() => {
                        successDiv.remove();
                    }, 3000);
                }
            } else {
                throw new Error(result.error || "Failed to resend OTP");
            }
        } catch (err: any) {
            setError(err.message || "Failed to resend OTP");
        }
    };

    if (success) {
        return (
            <div className="bg-white rounded-3xl shadow-xl shadow-blue-100/50 p-8 border border-gray-100">
                <div className="text-center">
                    <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-green-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#0F172A] mb-2">OTP Verified!</h2>
                    <p className="text-gray-600 mb-4">
                        Redirecting to reset password...
                    </p>
                    <Loader2 className="w-6 h-6 animate-spin mx-auto mt-4 text-[#14B8A6]" />
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-3xl shadow-xl shadow-blue-100/50 p-8 border border-gray-100">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-[#0F172A] mb-2">Verify OTP</h1>
                <p className="text-gray-500">
                    Enter the 6-digit code sent to <strong>{email}</strong>
                </p>
            </div>

            {error && (
                <div className="error-container mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                    <p className="text-sm text-red-600 font-medium">{error}</p>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3 text-center">
                        Enter OTP
                    </label>
                    <div className="flex gap-2 justify-center">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                id={`otp-${index}`}
                                type="text"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => handleChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                className="w-12 h-14 text-center text-xl font-bold bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#14B8A6] focus:ring-4 focus:ring-blue-100 outline-none transition"
                            />
                        ))}
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full cursor-pointer bg-[#14B8A6] text-[#0F172A] py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#059669] transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg shadow-blue-200"
                >
                    {loading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                        "Verify OTP"
                    )}
                </button>

                <div className="text-center">
                    <button
                        type="button"
                        onClick={handleResendOTP}
                        disabled={resendCooldown > 0}
                        className={`text-sm font-medium transition ${
                            resendCooldown > 0 
                                ? 'text-gray-400 cursor-not-allowed' 
                                : 'text-[#14B8A6] hover:text-[#059669]'
                        }`}
                    >
                        {resendCooldown > 0 
                            ? `Resend OTP in ${resendCooldown}s` 
                            : 'Resend OTP'}
                    </button>
                </div>
            </form>

            <Link
                href="/forgot-password"
                className="flex items-center justify-center gap-2 mt-6 text-sm text-gray-600 hover:text-[#14B8A6] transition"
            >
                <ArrowLeft className="w-4 h-4" />
                Back to Forgot Password
            </Link>
        </div>
    );
}

export default function VerifyOTPPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full">
                <Link href="/" className="flex items-center justify-center gap-2 mb-8 group">
                    <div className="bg-[#0F766E] p-2 rounded-xl group-hover:scale-110 transition">
                        <QrCode className="text-white w-8 h-8" />
                    </div>
                    <span className="text-2xl font-bold text-gray-900">Qrrakshak</span>
                </Link>

                <Suspense fallback={<div className="flex justify-center items-center min-h-[400px]"><Loader2 className="animate-spin text-blue-600" size={32} /></div>}>
                    <VerifyOTPForm />
                </Suspense>

                <p className="text-center mt-8 text-gray-400 text-sm">
                    Protected by industry standard encryption.
                </p>
            </div>
        </div>
    );
}