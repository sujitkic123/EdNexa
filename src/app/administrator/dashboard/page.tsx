"use client";

import { useEffect, useState } from "react";
import { Loader2, Users, ShieldCheck, UserCog, UserCheck, UserX } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function SuperAdminDashboard() {
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    totalUsers: 0,
    administrators: 0,
    admins: 0,
    users: 0,
    active: 0,
    inactive: 0,
  });

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    setLoading(true);

    try {
      const { data, error } = await supabase
        .from("users")
        .select("role, is_active");

      if (error) throw error;

      const totalUsers = data.length;
      const administrators = data.filter(
        (u) => u.role === "administrator"
      ).length;

      const admins = data.filter((u) => u.role === "admin").length;

      const users = data.filter((u) => u.role === "user").length;

      const active = data.filter((u) => u.is_active).length;

      const inactive = data.filter((u) => !u.is_active).length;

      setStats({
        totalUsers,
        administrators,
        admins,
        users,
        active,
        inactive,
      });
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  const cards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: Users,
      color: "bg-blue-500",
    },
    {
      title: "Administrators",
      value: stats.administrators,
      icon: ShieldCheck,
      color: "bg-purple-500",
    },
    {
      title: "Admins",
      value: stats.admins,
      icon: UserCog,
      color: "bg-indigo-500",
    },
    {
      title: "Normal Users",
      value: stats.users,
      icon: Users,
      color: "bg-green-500",
    },
    {
      title: "Active Users",
      value: stats.active,
      icon: UserCheck,
      color: "bg-emerald-500",
    },
    {
      title: "Inactive Users",
      value: stats.inactive,
      icon: UserX,
      color: "bg-red-500",
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Whitelabel Dashboard
        </h1>
        <p className="text-slate-500">
          Platform overview and user statistics.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-2xl bg-white shadow-sm border p-6 hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">{card.title}</p>

                  <h2 className="text-4xl font-bold mt-2">
                    {card.value}
                  </h2>
                </div>

                <div
                  className={`${card.color} w-14 h-14 rounded-xl flex items-center justify-center`}
                >
                  <Icon className="text-white" size={28} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}