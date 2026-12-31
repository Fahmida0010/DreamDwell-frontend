"use client";

import { useEffect, useState } from "react";
import { Home, ClipboardCheck, DollarSign } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import axiosInstance from "@/lib/axios";

interface LandlordStats {
  totalProperties: number;
  activeRequests: number;
  totalEarnings: number;
}

const COLORS = ["#10B981", "#3B82F6", "#F59E0B"];

function LandlordOverviewSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      {/* Header Skeleton */}
      <div className="space-y-2">
        <div className="h-8 w-52 max-w-full rounded-lg bg-gray-200" />
        <div className="h-4 w-80 max-w-full rounded-md bg-gray-100" />
      </div>

      {/* Stats Grid Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="bg-white shadow-sm p-6 flex items-center justify-between rounded-2xl"
          >
            <div className="space-y-2">
              <div className="h-4 w-32 rounded bg-gray-100" />
              <div className="h-9 w-24 rounded-lg bg-gray-200" />
            </div>
            <div className="w-14 h-14 rounded-xl bg-gray-200 shrink-0" />
          </div>
        ))}
      </div>

      {/* Chart Skeleton */}
      <div className="bg-white shadow-sm p-6 rounded-2xl space-y-4">
        <div className="h-7 w-56 max-w-full rounded-lg bg-gray-200" />
        <div className="w-full h-64 sm:h-72 flex items-end justify-around gap-4 sm:gap-8 px-4 pt-6">
          {[65, 85, 50].map((height, idx) => (
            <div
              key={idx}
              className="w-14 sm:w-20 rounded-t-lg bg-gray-200"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LandlordOverview() {
  const [data, setData] = useState<LandlordStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axiosInstance.get("/landlord-overview");
        const result = res.data;

        if (result.success) {
          setData(result.data);
        } else {
          setError("Data fetching failed.");
        }
      } catch (err) {
        setError("Server is not responding.");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <LandlordOverviewSkeleton />;
  }

  if (error) {
    return <div className="alert alert-error">{error}</div>;
  }

  const totalProperties = data?.totalProperties || 0;
  const activeRequests = data?.activeRequests || 0;
  const totalEarnings = data?.totalEarnings || 0;

  const stats = [
    {
      title: "Total Properties",
      value: totalProperties,
      icon: Home,
      color: "bg-emerald-500/10 text-emerald-600",
    },
    {
      title: "Active Requests",
      value: activeRequests,
      icon: ClipboardCheck,
      color: "bg-blue-500/10 text-blue-600",
    },
    {
      title: "Total Earnings",
      value: `$${totalEarnings.toFixed(2)}`,
      icon: DollarSign,
      color: "bg-amber-500/10 text-amber-600",
    },
  ];

  const chartData = [
    { name: "Properties", value: totalProperties },
    { name: "Active Requests", value: activeRequests },
    { name: "Earnings ($)", value: Number(totalEarnings.toFixed(2)) },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Landlord Overview</h1>
        <p className="text-gray-500">Your real-time property and earnings information</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white shadow-sm p-6 flex items-center justify-between rounded-2xl"
            >
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                  {stat.title}
                </p>
                <h3 className="text-3xl font-bold text-gray-900">
                  {stat.value}
                </h3>
              </div>
              <div className={`p-4 rounded-xl ${stat.color} shrink-0`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Overview Graph */}
      <div className="bg-white shadow-sm p-6 rounded-2xl">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          Property &amp; Earnings Summary
        </h2>
        <div className="w-full h-64 sm:h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis
                dataKey="name"
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                allowDecimals={false}
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip cursor={{ fill: "transparent" }} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={56}>
                {chartData.map((entry, index) => (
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