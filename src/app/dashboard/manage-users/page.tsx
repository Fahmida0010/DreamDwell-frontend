"use client";

import axiosInstance from "@/lib/axios";
import { ShieldOff, ShieldCheck, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "ACTIVE" | "BLOCKED";
}

function ManageUsersSkeleton() {
  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto bg-white rounded-2xl shadow-sm mt-4 animate-pulse">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
        <div className="space-y-2">
          <div className="h-7 w-48 rounded-lg bg-gray-200" />
          <div className="h-4 w-80 max-w-full rounded bg-gray-100" />
        </div>
        <div className="h-9 w-32 rounded-xl bg-gray-200 self-start sm:self-center" />
      </div>

      {/* Mobile Skeleton Cards */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="bg-gray-50 rounded-2xl p-4 flex flex-col gap-3"
          >
            <div className="flex justify-between items-start gap-2">
              <div className="space-y-1.5 flex-1">
                <div className="h-4 w-36 rounded bg-gray-200" />
                <div className="h-3 w-48 rounded bg-gray-100" />
              </div>
              <div className="h-6 w-20 rounded-lg bg-gray-200 shrink-0" />
            </div>
            <div className="h-px bg-gray-200/70 my-1" />
            <div className="flex justify-between items-center">
              <div className="h-7 w-20 rounded-xl bg-gray-200" />
              <div className="h-8 w-24 rounded-xl bg-gray-200" />
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Skeleton Table */}
      <div className="hidden md:block overflow-x-auto w-full">
        <div className="bg-gray-100 rounded-xl px-6 py-4 flex items-center justify-between gap-4">
          <div className="h-4 w-24 rounded bg-gray-200" />
          <div className="h-4 w-36 rounded bg-gray-200" />
          <div className="h-4 w-20 rounded bg-gray-200" />
          <div className="h-4 w-20 rounded bg-gray-200" />
          <div className="h-4 w-28 rounded bg-gray-200" />
        </div>
        <div className="divide-y divide-gray-100">
          {[0, 1, 2, 3, 4].map((row) => (
            <div
              key={row}
              className="px-6 py-4 flex items-center justify-between gap-4"
            >
              <div className="h-4 w-36 rounded bg-gray-200" />
              <div className="h-4 w-52 rounded bg-gray-100" />
              <div className="h-6 w-20 rounded-lg bg-gray-200" />
              <div className="h-6 w-20 rounded-xl bg-gray-200" />
              <div className="h-8 w-28 rounded-xl bg-gray-200" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ManageUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);

  // ১. সব ইউজার ব্যাকএন্ড থেকে নিয়ে আসা
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/admin/users");
      if (response.data?.success) {
        setUsers(response.data.data);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ২. ইউজারের স্ট্যাটাস (ACTIVE / BLOCKED) আপডেট করা
  const handleToggleStatus = async (
    userId: string,
    currentStatus: "ACTIVE" | "BLOCKED"
  ) => {
    const newStatus = currentStatus === "ACTIVE" ? "BLOCKED" : "ACTIVE";
    try {
      setActionLoadingId(userId);
      setError("");

      const response = await axiosInstance.patch(`/admin/users/${userId}`, {
        status: newStatus,
      });

      if (response.data?.success) {
        setUsers((prevUsers) =>
          prevUsers.map((user) =>
            user.id === userId ? { ...user, status: newStatus } : user
          )
        );
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to update user status.");
    } finally {
      setActionLoadingId(null);
    }
  };

  if (loading) {
    return <ManageUsersSkeleton />;
  }

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto bg-white rounded-2xl shadow-sm mt-4">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-gray-900">
            User Management
          </h1>
          <p className="text-xs md:text-sm text-gray-500">
            Manage all registered users, roles, and access controls.
          </p>
        </div>
        <span className="bg-gray-100 text-gray-700 font-semibold self-start sm:self-center py-2 px-4 rounded-xl text-xs md:text-sm shrink-0">
          {users.length} Total Users
        </span>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm font-medium">
          <span>{error}</span>
        </div>
      )}

      {users.length === 0 ? (
        <div className="text-center py-12 text-gray-400 bg-gray-50 rounded-2xl">
          No users found.
        </div>
      ) : (
        <>
          {/* ১. মোবাইল ভিউ: স্মল স্ক্রিনে গ্রিড/কার্ড মেথড */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {users.map((user) => (
              <div
                key={user.id}
                className="bg-gray-50/70 rounded-2xl p-4 flex flex-col gap-3 transition-all hover:shadow-sm"
              >
                {/* নাম ও রোল */}
                <div className="flex justify-between items-start gap-2">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-gray-900 text-base truncate">
                      {user.name}
                    </h3>
                    <p className="text-xs text-gray-500 break-all">{user.email}</p>
                  </div>
                  <span
                    className={`font-semibold text-[10px] py-1.5 px-2.5 rounded-lg shrink-0 ${
                      user.role === "ADMIN"
                        ? "bg-red-100 text-red-700"
                        : user.role === "LANDLORD"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {user.role}
                  </span>
                </div>

                <div className="h-px bg-gray-200/70 my-0.5" />

                {/* স্ট্যাটাস ও অ্যাকশন বাটন */}
                <div className="flex justify-between items-center gap-2">
                  <span
                    className={`font-medium text-xs py-1.5 px-3 rounded-xl shrink-0 ${
                      user.status === "ACTIVE"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {user.status}
                  </span>

                  <div>
                    {user.role === "ADMIN" ? (
                      <span className="text-xs text-gray-400 italic font-medium px-2">
                        Protected
                      </span>
                    ) : (
                      <button
                        onClick={() => handleToggleStatus(user.id, user.status)}
                        disabled={actionLoadingId === user.id}
                        className={`inline-flex items-center justify-center gap-1.5 text-xs font-semibold rounded-xl transition-all px-3.5 py-2 whitespace-nowrap cursor-pointer disabled:opacity-60 ${
                          user.status === "ACTIVE"
                            ? "bg-amber-50 text-amber-700 hover:bg-amber-500 hover:text-white"
                            : "bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white"
                        }`}
                      >
                        {actionLoadingId === user.id ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : user.status === "ACTIVE" ? (
                          <ShieldOff className="w-3.5 h-3.5" />
                        ) : (
                          <ShieldCheck className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {user.status === "ACTIVE" ? "Block" : "Unblock"}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ২. ডেস্কটপ ভিউ: বড় স্ক্রিনে টেবিল মেথড */}
          <div className="hidden md:block overflow-x-auto w-full rounded-xl">
            <table className="w-full text-gray-800 border-collapse">
              <thead className="bg-gray-100 text-gray-700 font-semibold text-sm">
                <tr>
                  <th className="rounded-l-xl py-4 pl-5 text-left">Name</th>
                  <th className="py-4 px-4 text-left">Email</th>
                  <th className="py-4 px-4 text-left">Role</th>
                  <th className="py-4 px-4 text-left">Status</th>
                  <th className="text-right rounded-r-xl py-4 pr-6">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="font-medium text-gray-900 py-4 pl-5 whitespace-nowrap">
                      {user.name}
                    </td>
                    <td className="text-gray-600 py-4 px-4 whitespace-nowrap">
                      {user.email}
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span
                        className={`font-semibold text-xs py-1.5 px-2.5 rounded-lg inline-block ${
                          user.role === "ADMIN"
                            ? "bg-red-100 text-red-700"
                            : user.role === "LANDLORD"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span
                        className={`font-medium text-xs py-1.5 px-3 rounded-xl inline-block ${
                          user.status === "ACTIVE"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="text-right py-4 pr-6 whitespace-nowrap">
                      {user.role === "ADMIN" ? (
                        <span className="text-xs text-gray-400 italic font-medium">
                          Protected
                        </span>
                      ) : (
                        <button
                          onClick={() => handleToggleStatus(user.id, user.status)}
                          disabled={actionLoadingId === user.id}
                          className={`inline-flex items-center justify-center gap-1.5 text-xs font-semibold rounded-xl transition-all px-3.5 py-2 whitespace-nowrap cursor-pointer disabled:opacity-60 ${
                            user.status === "ACTIVE"
                              ? "bg-amber-50 text-amber-700 hover:bg-amber-500 hover:text-white"
                              : "bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white"
                          }`}
                        >
                          {actionLoadingId === user.id ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : user.status === "ACTIVE" ? (
                            <ShieldOff className="w-3.5 h-3.5" />
                          ) : (
                            <ShieldCheck className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {user.status === "ACTIVE"
                              ? "Block User"
                              : "Unblock User"}
                          </span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}