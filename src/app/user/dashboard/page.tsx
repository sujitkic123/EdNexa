"use client";
export const dynamic = 'force-dynamic';

import { useEffect, useState } from "react";

import Link from "next/link";


export default function DashboardPage() {
    
  
    
    const [adminName, setAdminName] = useState("user");

   

    useEffect(() => {
        const fetchDashboardData = async () => {
            const userStr = localStorage.getItem("user");
            if (!userStr) {
               
                return;
            }
            const user = JSON.parse(userStr);
            setAdminName(user.full_name || "User");

            if (!user.id) {
                console.error("User ID missing from storage!", user);
                
                return;
            }

            console.log("Fetching dashboard data for user:", user.id);

            


        };

        fetchDashboardData();
               

    }, []);

    

    return (
        <div className="space-y-6 animate-fadeIn pb-10">
            {/* Header - More compact */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#14B8A6] p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
                <div className="relative z-10">
                    <h1 className="text-3xl font-black mb-1 tracking-tight">Hi, {adminName.split(' ')[0]}!</h1>
                    <p className="opacity-60 text-sm font-medium uppercase tracking-[0.2em]">Dashboard Control Center</p>
                </div>
                <Link href="/user/meeting-link" className="relative z-10 bg-white/10 backdrop-blur-xl border border-white/20 text-white px-8 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-white/20 transition">Meeting Link</Link>
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px] -mr-32 -mt-32"></div>
            </div>

            
        </div>
    );
}