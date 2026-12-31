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
        <div className="h-8 w-48 max-w-full rounded-lg bg-gray-200" />
        <div className="h-4 w-72 max-w-full rounded-md bg-gray-100" />
      </div>

      {/* Stats Cards Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="bg-white shadow-sm p-6 flex items-center justify-between rounded-2xl"
          >
            <div className="space-y-2">
              <div className="h-5 w-36 rounded bg-gray-100" />
              <div className="h-9 w-16 rounded-lg bg-gray-200" />
            </div>
            <div className="w-14 h-14 rounded-xl bg-gray-200 shrink-0" />
          </div>
        ))}
      </div>

      {/* Chart Skeleton */}
      <div className="bg-white shadow-sm p-6 rounded-2xl space-y-4">
        <div className="h-7 w-52 max-w-full rounded-lg bg-gray-200" />
        <div className="w-full h-64 flex items-end justify-between gap-3 sm:gap-6 px-2 sm:px-6 pt-4">
          {[45, 80, 55, 95, 65, 75].map((height, idx) => (
            <div
              key={idx}
              className="flex-1 max-w-[50px] rounded-t-lg bg-gray-200"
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white shadow-sm p-6 flex items-center justify-between rounded-2xl"
            >
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <h3 className="text-3xl font-bold">{stat.value}</h3>
              </div>
              <div className={`p-4 rounded-xl ${stat.color} shrink-0`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Graph Chart Section */}
      <div className="bg-white shadow-sm p-6 rounded-2xl">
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