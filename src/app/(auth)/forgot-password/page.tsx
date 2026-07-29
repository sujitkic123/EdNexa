"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { QrCode, Mail, ArrowLeft, Loader2, CheckCircle } from "lucide-react";

function ForgotPasswordForm() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [email, setEmail] = useState("");
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const formData = new FormData(e.currentTarget);
        const email = formData.get("email") as string;
        setEmail(email);

        try {
            const response = await fetch("/api/auth/forgot-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.error || "Failed to send OTP");
            }

            setSuccess(true);
            // Redirect to verify OTP page after 2 seconds
            setTimeout(() => {
                router.push(`/verify-otp?email=${encodeURIComponent(email)}`);
            }, 2000);
        } catch (err: any) {
            setError(err.message || "Failed to send OTP. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="bg-white rounded-3xl shadow-xl shadow-blue-100/50 p-8 border border-gray-100">
                <div className="text-center">
                    <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-green-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#0F172A] mb-2">OTP Sent!</h2>
                    <p className="text-gray-600 mb-4">
                        We&apos;ve sent a verification code to <strong>{email}</strong>
                    </p>
                    <p className="text-sm text-gray-500">Redirecting to verification...</p>
                    <Loader2 className="w-6 h-6 animate-spin mx-auto mt-4 text-[#14B8A6]" />
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-3xl shadow-xl shadow-blue-100/50 p-8 border border-gray-100">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-[#0F172A] mb-2">Forgot Password</h1>
                <p className="text-gray-500">Enter your email to receive an OTP</p>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                    <p className="text-sm text-red-600 font-medium">{error}</p>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                    <div className="relative">
                        <input
                            type="email"
                            name="email"
                            required
                            placeholder="admin@example.com"
                            className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#14B8A6] focus:ring-4 focus:ring-blue-100 outline-none transition"
                        />
                        <Mail className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    </div>
                </div>

                <button
                    disabled={loading}
                    className="w-full cursor-pointer bg-[#14B8A6] text-[#0F172A] py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#059669] transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg shadow-blue-200"
                >
                    {loading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                        "Send OTP"
                    )}
                </button>
            </form>

            <Link
                href="/login"
                className="flex items-center justify-center gap-2 mt-6 text-sm text-gray-600 hover:text-[#14B8A6] transition"
            >
                <ArrowLeft className="w-4 h-4" />
                Back to Login
            </Link>
        </div>
    );
}

export default function ForgotPasswordPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full">
                {/* Logo */}
                <Link href="/" className="flex items-center justify-center gap-2 mb-8 group">
                    <div className="bg-[#0F766E] p-2 rounded-xl group-hover:scale-110 transition">
                        <QrCode className="text-white w-8 h-8" />
                    </div>
                    <span className="text-2xl font-bold text-gray-900">Qrrakshak</span>
                </Link>

                {/* Card */}
                <Suspense fallback={<div className="flex justify-center items-center min-h-[400px]"><Loader2 className="animate-spin text-blue-600" size={32} /></div>}>
                    <ForgotPasswordForm />
                </Suspense>

                {/* Footer */}
                <p className="text-center mt-8 text-gray-400 text-sm">
                    Protected by industry standard encryption.
                </p>
            </div>
        </div>
    );
}