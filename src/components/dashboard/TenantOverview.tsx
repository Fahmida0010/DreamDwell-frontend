"use client";

import { useEffect, useState } from "react";
import { ClipboardList, CreditCard, CheckCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import axiosInstance from "@/lib/axios";

interface TenantStats {
  totalRequests: number;
  pendingPayments: number;
  approvedRentals: number;
  chartData: { name: string; value: number }[];
}

const COLORS = ["#10B981", "#F59E0B", "#EF4444"];

function TenantOverviewSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      {/* Header Skeleton */}
      <div className="space-y-2">
        <div className="h-7 w-48 rounded-lg bg-base-300/70" />
        <div className="h-4 w-72 rounded-md bg-base-300/50" />
      </div>

      {/* Stats Cards Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="card bg-base-100 shadow-sm p-6 flex flex-row items-center justify-between rounded-2xl"
          >
            <div className="space-y-3">
              <div className="h-4 w-32 rounded bg-base-300/60" />
              <div className="h-9 w-16 rounded-lg bg-base-300/80" />
            </div>
            <div className="h-14 w-14 rounded-xl bg-base-300/60" />
          </div>
        ))}
      </div>

      {/* Chart Skeleton */}
      <div className="card bg-base-100 shadow-sm p-6 rounded-2xl space-y-4">
        <div className="h-6 w-52 rounded-lg bg-base-300/70" />
        <div className="w-full h-64 flex items-end justify-between gap-4 px-4 pt-6">
          {[45, 80, 55, 95, 65, 75].map((height, idx) => (
            <div
              key={idx}
              className="flex-1 rounded-t-lg bg-base-300/60"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TenantOverview() {
  const [data, setData] = useState<TenantStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axiosInstance.get("/tenant-overview");
        const result = res.data;

        if (result.success) {
          setData(result.data);
        } else {
          setError("Data fetching failed.");
        }
      } catch (err) {
        setError("Server error occurred.");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <TenantOverviewSkeleton />;
  }

  if (error) {
    return <div className="alert alert-error">{error}</div>;
  }

  const stats = [
    {
      title: "Total Rental Requests",
      value: data?.totalRequests || 0,
      icon: ClipboardList,
      color: "bg-blue-500/10 text-blue-600",
    },
    {
      title: "Pending Payments",
      value: data?.pendingPayments || 0,
      icon: CreditCard,
      color: "bg-amber-500/10 text-amber-600",
    },
    {
      title: "Approved Rentals",
      value: data?.approvedRentals || 0,
      icon: CheckCircle,
      color: "bg-emerald-500/10 text-emerald-600",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Tenant Overview</h1>
        <p className="text-gray-500">Your real-time rental request and payment information</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="card bg-base-100 shadow-sm p-6 flex flex-row items-center justify-between rounded-2xl"
            >
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <h3 className="text-3xl font-bold">{stat.value}</h3>
              </div>
              <div className={`p-4 rounded-xl ${stat.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Graph Chart Section */}
      <div className="card bg-base-100 shadow-sm p-6 rounded-2xl">
        <h2 className="text-lg font-bold mb-4">Rental Activity Analysis</h2>
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data?.chartData || []}>
              <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis allowDecimals={false} stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip cursor={{ fill: "transparent" }} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={50}>
                {(data?.chartData || []).map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}