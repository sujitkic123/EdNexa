"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { QrCode, Mail, Lock, Loader2, ShieldOff, Map } from "lucide-react";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";

function LoginForm() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();
    const searchParams = useSearchParams();
    const isSuspended = searchParams.get('reason') === 'suspended';

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const formData = new FormData(e.currentTarget);
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;

        try {
            const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.error || "Invalid email or password");
            }

            // Store user session
            localStorage.setItem("user", JSON.stringify(result.user));

            // Role-based redirect - Force full page reload for Vercel stability
            const role = (result.user?.role || "").toLowerCase().trim();
            console.log("Login successful, role:", role);

            if (role === "user") {
                window.location.href = "/user/dashboard";
            }else if (role === "administrator") {
                window.location.href = "/administrator/dashboard";
            } 
        } catch (err: any) {
            setError(err.message || "Failed to sign in. Please check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-3xl shadow-xl shadow-blue-100/50 p-8 border border-gray-100">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-[#0F172A] mb-2">Welcome Back</h1>
                <p className="text-gray-500">Log in to Achive your Career Goals</p>
            </div>

            {isSuspended && (
                <div className="mb-6 p-4 bg-orange-50 border border-orange-200 rounded-xl flex items-start gap-3">
                    <ShieldOff className="text-orange-500 shrink-0 mt-0.5" size={18} />
                    <div>
                        <p className="text-sm font-bold text-orange-700">Account Suspended</p>
                        <p className="text-xs text-orange-600 mt-0.5">Your account has been suspended by the platform admin. Please contact support.</p>
                    </div>
                </div>
            )}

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

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                    <div className="relative">
                        <input
                            type="password"
                            name="password"
                            required
                            placeholder="••••••••"
                            className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#14B8A6] focus:ring-4 focus:ring-blue-100 outline-none transition"
                        />
                        <Lock className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    </div>
                </div>

                

                <button
                    disabled={loading}
                    className="w-full cursor-pointer bg-blue-600 text-[#0F172A] py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg shadow-blue-200"
                >
                    {loading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                        "Sign In"
                    )}
                </button>
            </form>

            
        </div>
    );
}

export default function LoginPage() {
    return (
        <>
        <Navbar/>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full">
                {/* Logo */}
                <Link href="/" className="flex items-center justify-center gap-2 mb-8 group">
                    <div className="bg-blue-600 p-2 rounded-xl group-hover:scale-110 transition">
                        
                         <Map size={22} />
                    </div>
                    <span className="text-2xl font-bold text-gray-900">EdNexa</span>
                </Link>

                {/* Card */}
                <Suspense fallback={<div className="flex justify-center items-center min-h-[400px]"><Loader2 className="animate-spin text-blue-600" size={32} /></div>}>
                    <LoginForm />
                </Suspense>

                {/* Footer */}
                <p className="text-center mt-8 text-gray-400 text-sm">
                    Protected by industry standard encryption.
                </p>
            </div>
        </div>
        <Footer/>
        </>
    );
}


