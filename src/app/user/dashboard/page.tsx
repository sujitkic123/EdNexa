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
        <>
       
        <div className="space-y-6 animate-fadeIn pb-10">
            {/* Header - More compact */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-blue-500 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
                <div className="relative z-10">
                    <h1 className="text-3xl font-black mb-1 tracking-tight">Hi, {adminName.split(' ')[0]}!</h1>
                    <p className="opacity-60 text-sm font-medium uppercase tracking-[0.2em]">Dashboard Control Center</p>
                </div>
                <Link href="/user/meeting-link" className="relative z-10 bg-white/10 backdrop-blur-xl border border-white/20 text-white px-8 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-white/20 transition">Meeting Link</Link>
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px] -mr-32 -mt-32"></div>
            </div>

            
        </div>
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8">
  <h2 className="text-2xl font-bold text-gray-900 mb-4">
    Welcome to Your Career Journey 
  </h2>

  <p className="text-gray-600 leading-7">
    Every successful career starts with the right guidance. This platform helps
    students discover career opportunities based on their interests, skills,
    and academic background. Whether you are in School or
    college, you can explore different career paths, understand eligibility,
    entrance exams, required skills, top colleges, and future job
    opportunities.
  </p>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
    <div className="rounded-2xl border p-6 bg-[#F0FDFA]">
      <div className="text-3xl mb-3">🎯</div>
      <h3 className="font-bold text-lg mb-2">Choose the Right Career</h3>
      <p className="text-gray-600 text-sm">
        Explore career options that match your interests and strengths.
      </p>
    </div>

    <div className="rounded-2xl border p-6 bg-[#EFF6FF]">
      <div className="text-3xl mb-3">📚</div>
      <h3 className="font-bold text-lg mb-2">Learn the Roadmap</h3>
      <p className="text-gray-600 text-sm">
        Get step-by-step guidance on courses, entrance exams, colleges, and
        required skills.
      </p>
    </div>

    <div className="rounded-2xl border p-6 bg-[#FEFCE8]">
      <div className="text-3xl mb-3">💼</div>
      <h3 className="font-bold text-lg mb-2">Build Your Future</h3>
      <p className="text-gray-600 text-sm">
        Discover high-demand careers, salary insights, and future growth
        opportunities.
      </p>
    </div>
  </div>

  <div className="mt-8 rounded-2xl bg-[#14B8A6] text-white p-6">
    <h3 className="text-xl font-bold mb-2">Your Success Starts Today</h3>
    <p className="text-white/90">
      Don&apos;t just choose a course—choose a career with confidence. Explore,
      learn, and plan your future with expert guidance designed for students.
    </p>
  </div>
</div>
 </>
    );
}