"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { QrCode, Lock, Loader2, ArrowLeft, CheckCircle, Eye, EyeOff } from "lucide-react";

function ResetPasswordForm() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const router = useRouter();
    const searchParams = useSearchParams();
    const email = searchParams.get("email") || "";
    const otp = searchParams.get("otp") || "";

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const formData = new FormData(e.currentTarget);
        const password = formData.get("password") as string;
        const confirmPassword = formData.get("confirmPassword") as string;

        // Password validation
        if (password !== confirmPassword) {
            setError("Passwords do not match");
            setLoading(false);
            return;
        }

        if (password.length < 8) {
            setError("Password must be at least 8 characters long");
            setLoading(false);
            return;
        }

        // Password strength validation
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/;
        if (!passwordRegex.test(password)) {
            setError("Password must contain at least one uppercase letter, one lowercase letter, and one number");
            setLoading(false);
            return;
        }

        try {
            const response = await fetch("/api/auth/update-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, otp, newPassword: password }),
            });

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.error || "Failed to reset password");
            }

            setSuccess(true);
            setTimeout(() => {
                router.push("/login");
            }, 3000);
        } catch (err: any) {
            setError(err.message || "Failed to reset password. Please try again.");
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
                    <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Password Reset!</h2>
                    <p className="text-gray-600 mb-4">
                        Your password has been successfully reset.
                    </p>
                    <p className="text-sm text-gray-500">Redirecting to login...</p>
                    <Loader2 className="w-6 h-6 animate-spin mx-auto mt-4 text-[#14B8A6]" />
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-3xl shadow-xl shadow-blue-100/50 p-8 border border-gray-100">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-[#0F172A] mb-2">Reset Password</h1>
                <p className="text-gray-500">Create a new password for your account</p>
                <p className="text-xs text-gray-400 mt-1">
                    Resetting password for: <strong className="text-gray-600">{email}</strong>
                </p>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                    <p className="text-sm text-red-600 font-medium">{error}</p>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">New Password</label>
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            required
                            minLength={8}
                            placeholder="••••••••"
                            className="w-full pl-11 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#14B8A6] focus:ring-4 focus:ring-blue-100 outline-none transition"
                        />
                        <Lock className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>
                    <div className="mt-2 space-y-1">
                        <p className="text-xs text-gray-500">• Must be at least 8 characters</p>
                        <p className="text-xs text-gray-500">• Must contain uppercase, lowercase, and number</p>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
                    <div className="relative">
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            name="confirmPassword"
                            required
                            placeholder="••••••••"
                            className="w-full pl-11 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#14B8A6] focus:ring-4 focus:ring-blue-100 outline-none transition"
                        />
                        <Lock className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                <button
                    disabled={loading}
                    className="w-full cursor-pointer bg-[#14B8A6] text-[#0F172A] py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#059669] transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg shadow-blue-200"
                >
                    {loading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                        "Reset Password"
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

export default function ResetPasswordPage() {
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
                    <ResetPasswordForm />
                </Suspense>

                <p className="text-center mt-8 text-gray-400 text-sm">
                    Protected by industry standard encryption.
                </p>
            </div>
        </div>
    );
}