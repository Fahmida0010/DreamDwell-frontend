"use client";

import { useEffect, useState } from "react";
import { Users, Home, CheckCircle, ClipboardList } from "lucide-react";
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

interface OverviewData {
  totalUsers: number;
  availableProperties: number;
  rentedProperties: number;
  totalRentalRequests: number;
}

const COLORS = ["#3B82F6", "#10B981", "#A855F7", "#F59E0B"];

function AdminOverviewSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      {/* Header Skeleton */}
      <div className="space-y-2">
        <div className="h-8 w-64 max-w-full rounded-lg bg-gray-200" />
        <div className="h-4 w-72 max-w-full rounded-md bg-gray-100" />
      </div>

      {/* Stats Grid Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[0, 1, 2, 3].map((item) => (
          <div
            key={item}
            className="bg-white shadow-sm p-6 flex items-center justify-between rounded-2xl"
          >
            <div className="space-y-2">
              <div className="h-4 w-32 rounded bg-gray-100" />
              <div className="h-9 w-16 rounded-lg bg-gray-200" />
            </div>
            <div className="w-14 h-14 rounded-xl bg-gray-200 shrink-0" />
          </div>
        ))}
      </div>

      {/* Chart Skeleton */}
      <div className="bg-white shadow-sm p-6 rounded-2xl space-y-4">
        <div className="h-7 w-60 max-w-full rounded-lg bg-gray-200" />
        <div className="w-full h-64 sm:h-72 flex items-end justify-around gap-3 sm:gap-6 px-4 pt-6">
          {[70, 55, 45, 85].map((height, idx) => (
            <div
              key={idx}
              className="w-12 sm:w-20 rounded-t-lg bg-gray-200"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AdminOverview() {
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const res = await axiosInstance.get("/admin/overview");
        const result = res.data;

        if (result.success) {
          setData(result.data);
        } else {
          setError("Data loading failed");
        }
      } catch (err) {
        setError("server error occurred while fetching data");
      } finally {
        setLoading(false);
      }
    };

    fetchOverview();
  }, []);

  if (loading) {
    return <AdminOverviewSkeleton />;
  }

  if (error) {
    return <div className="alert alert-error">{error}</div>;
  }

  const totalUsers = data?.totalUsers || 0;
  const availableProperties = data?.availableProperties || 0;
  const rentedProperties = data?.rentedProperties || 0;
  const totalRentalRequests = data?.totalRentalRequests || 0;

  // স্ট্যাটাস কার্ডের ডাটা অ্যারে
  const stats = [
    {
      title: "Total Users",
      value: totalUsers,
      icon: Users,
      color: "bg-blue-500/10 text-blue-600",
    },
    {
      title: "Available Properties",
      value: availableProperties,
      icon: Home,
      color: "bg-green-500/10 text-green-600",
    },
    {
      title: "Rented Properties",
      value: rentedProperties,
      icon: CheckCircle,
      color: "bg-purple-500/10 text-purple-600",
    },
    {
      title: "Total Rental Requests",
      value: totalRentalRequests,
      icon: ClipboardList,
      color: "bg-amber-500/10 text-amber-600",
    },
  ];

  const chartData = [
    { name: "Users", value: totalUsers },
    { name: "Available", value: availableProperties },
    { name: "Rented", value: rentedProperties },
    { name: "Requests", value: totalRentalRequests },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Global Overview</h1>
        <p className="text-gray-500">Platform Health &amp; Real-time Statistics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
          Platform Activity Overview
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