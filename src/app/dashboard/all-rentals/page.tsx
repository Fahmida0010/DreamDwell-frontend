"use client";

import axiosInstance from "@/lib/axios";
import {
  Building2,
  Calendar,
  CreditCard,
  MapPin,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";

interface Tenant {
  id: string;
  name: string;
  email: string;
}

interface PropertyInfo {
  id: string;
  title: string;
  location: string;
  price: number;
}

interface RentalRequest {
  id: string;
  moveInDate: string;
  status: "PENDING" | "APPROVED" | "REJECTED" | "ACTIVE" | "COMPLETED";
  tenant: Tenant;
  property: PropertyInfo;
  payment: any | null;
}

function AllRentalRequestsSkeleton() {
  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto bg-white rounded-2xl shadow-sm animate-pulse">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div className="space-y-2">
          <div className="h-7 w-48 rounded-lg bg-gray-200" />
          <div className="h-4 w-72 max-w-full rounded bg-gray-100" />
        </div>
        <div className="h-9 w-36 rounded-xl bg-gray-200 self-start sm:self-center" />
      </div>

      {/* Desktop Skeleton Table */}
      <div className="hidden lg:block overflow-hidden rounded-xl">
        <div className="bg-gray-100 px-5 py-4 flex items-center justify-between gap-4">
          <div className="h-3.5 w-36 rounded bg-gray-200" />
          <div className="h-3.5 w-32 rounded bg-gray-200" />
          <div className="h-3.5 w-24 rounded bg-gray-200" />
          <div className="h-3.5 w-32 rounded bg-gray-200" />
          <div className="h-3.5 w-28 rounded bg-gray-200" />
        </div>
        <div className="divide-y divide-gray-100">
          {[0, 1, 2, 3, 4, 5].map((row) => (
            <div
              key={row}
              className="px-5 py-4 flex items-center justify-between gap-4"
            >
              <div className="space-y-1.5 min-w-[240px]">
                <div className="h-4 w-56 rounded bg-gray-200" />
                <div className="h-3 w-40 rounded bg-gray-100" />
              </div>
              <div className="space-y-1.5 min-w-[190px]">
                <div className="h-4 w-36 rounded bg-gray-200" />
                <div className="h-3 w-48 rounded bg-gray-100" />
              </div>
              <div className="h-4 w-24 rounded bg-gray-100" />
              <div className="space-y-1.5 min-w-[150px]">
                <div className="h-5 w-16 rounded-md bg-gray-200" />
                <div className="h-3 w-32 rounded bg-gray-100" />
              </div>
              <div className="h-7 w-24 rounded-full bg-gray-200" />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile & Tablet Skeleton Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
        {[0, 1, 2, 3].map((item) => (
          <div
            key={item}
            className="rounded-2xl p-4 bg-gray-50 space-y-3"
          >
            <div className="flex justify-between items-start gap-2">
              <div className="space-y-1.5 flex-1">
                <div className="h-4 w-44 rounded bg-gray-200" />
                <div className="h-3.5 w-28 rounded bg-gray-100" />
              </div>
              <div className="h-6 w-20 rounded-full bg-gray-200 shrink-0" />
            </div>
            <div className="bg-white p-3 rounded-xl space-y-2">
              <div className="h-3.5 w-48 rounded bg-gray-100" />
              <div className="h-3.5 w-36 rounded bg-gray-100" />
              <div className="h-3.5 w-40 rounded bg-gray-100" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AllRentalRequests() {
  const [rentals, setRentals] = useState<RentalRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRentals = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/admin/rentals");
      if (response.data?.success) {
        setRentals(response.data.data);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load rentals.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRentals();
  }, []);

  const getStatusClass = (status: string) => {
    switch (status) {
      case "APPROVED":
      case "ACTIVE":
      case "COMPLETED":
        return "bg-emerald-50 text-emerald-700";
      case "PENDING":
        return "bg-amber-50 text-amber-700";
      case "REJECTED":
      default:
        return "bg-rose-50 text-rose-700";
    }
  };

  if (loading) {
    return <AllRentalRequestsSkeleton />;
  }

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto bg-white rounded-2xl shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-gray-900">
            Rental Requests
          </h1>
          <p className="text-xs md:text-sm text-gray-500">
            Track and view tenant application statuses.
          </p>
        </div>
        <span className="bg-gray-100 text-gray-700 self-start sm:self-center font-semibold text-xs md:text-sm px-4 py-2 rounded-xl shrink-0">
          {rentals.length} Applications
        </span>
      </div>

      {error && (
        <div className="mb-4 bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm font-medium">
          <span>{error}</span>
        </div>
      )}

      {/* Desktop view Table */}
      <div className="overflow-x-auto w-full hidden lg:block rounded-xl">
        <table className="w-full text-gray-800 border-collapse">
          <thead className="bg-gray-100 text-gray-600 font-semibold text-xs uppercase tracking-wider">
            <tr>
              <th className="py-4 pl-5 pr-4 text-left rounded-l-xl">
                Property / Price
              </th>
              <th className="py-4 px-4 text-left">Tenant</th>
              <th className="py-4 px-4 text-left whitespace-nowrap">
                Move-in Date
              </th>
              <th className="py-4 px-4 text-left">Payment Info</th>
              <th className="py-4 pl-4 pr-5 text-right rounded-r-xl whitespace-nowrap">
                Application Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {rentals.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-10 text-gray-400">
                  No requests found.
                </td>
              </tr>
            ) : (
              rentals.map((rental) => (
                <tr
                  key={rental.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="py-4 pl-5 pr-4 max-w-[300px]">
                    <div className="font-semibold text-gray-900 text-sm truncate">
                      {rental.property?.title}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center gap-1 mt-0.5 truncate">
                      <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      <span className="truncate">
                        {rental.property?.location}
                      </span>
                      <span className="text-gray-300">•</span>
                      <span className="font-semibold text-gray-700 shrink-0">
                        ${rental.property?.price?.toLocaleString()}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4 max-w-[240px]">
                    <div className="text-sm font-medium text-gray-900 truncate">
                      {rental.tenant?.name}
                    </div>
                    <div className="text-xs text-gray-400 truncate">
                      {rental.tenant?.email}
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-700 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      <span>
                        {new Date(rental.moveInDate).toLocaleDateString()}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    {rental.payment ? (
                      <div className="space-y-1">
                        <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[11px] font-semibold px-2 py-0.5 rounded-md">
                          <CreditCard className="w-3 h-3" /> Paid
                        </span>
                        <div className="text-[11px] font-mono text-gray-400 max-w-[190px] truncate">
                          {rental.payment.transactionId}
                        </div>
                      </div>
                    ) : (
                      <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 text-[11px] font-semibold px-2.5 py-1 rounded-md">
                        Unpaid
                      </span>
                    )}
                  </td>
                  <td className="py-4 pl-4 pr-5 text-right whitespace-nowrap">
                    <span
                      className={`inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full ${getStatusClass(
                        rental.status
                      )}`}
                    >
                      {rental.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile and Tablet view Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
        {rentals.length === 0 ? (
          <div className="text-center py-10 text-gray-400 col-span-full">
            No requests found.
          </div>
        ) : (
          rentals.map((rental) => (
            <div
              key={rental.id}
              className="rounded-2xl p-4 bg-gray-50/70 space-y-3 hover:shadow-sm transition-shadow"
            >
              <div className="flex justify-between items-start gap-2">
                <div className="min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm line-clamp-1 flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-gray-400 shrink-0" />
                    <span className="truncate">{rental.property?.title}</span>
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    ${rental.property?.price?.toLocaleString()} / month
                  </p>
                </div>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider shrink-0 px-2.5 py-1 rounded-full ${getStatusClass(
                    rental.status
                  )}`}
                >
                  {rental.status}
                </span>
              </div>

              <div className="text-xs text-gray-600 space-y-2 bg-white p-3.5 rounded-xl">
                <div className="flex items-start gap-2">
                  <User className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                  <p className="break-words">
                    <strong className="text-gray-800">Tenant:</strong>{" "}
                    {rental.tenant?.name}{" "}
                    <span className="text-gray-400">
                      ({rental.tenant?.email})
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <p>
                    <strong className="text-gray-800">Move-in:</strong>{" "}
                    {new Date(rental.moveInDate).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <CreditCard className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                  <p className="break-all">
                    <strong className="text-gray-800">Payment:</strong>{" "}
                    {rental.payment ? (
                      <span className="text-emerald-600 font-semibold">
                        Paid ({rental.payment.transactionId})
                      </span>
                    ) : (
                      <span className="text-amber-600 font-semibold">
                        Unpaid
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}