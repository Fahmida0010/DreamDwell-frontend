"use client";

import { useEffect, useState } from "react";
import {
  ClipboardList,
  MapPin,
  CreditCard,
  MessageSquare,
  Loader2,
  User,
} from "lucide-react";
import Image from "next/image";
import axiosInstance from "@/lib/axios";

interface Property {
  title: string;
  location: string;
  price: number;
  images: string[];
  landlord?: {
    name: string;
    email: string;
  };
}

interface RentalRequest {
  id: string;
  propertyId: string;
  tenantId: string;
  status: "PENDING" | "APPROVED" | "REJECTED" | "ACTIVE" | "COMPLETED";
  moveInDate: string;
  createdAt: string;
  property: Property;
}

function MyRentalsSkeleton() {
  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 px-4 py-4 animate-pulse">
      {/* Header Skeleton */}
      <div className="flex flex-col gap-2 pb-5">
        <div className="h-8 w-64 rounded-xl bg-base-300/70" />
        <div className="h-4 w-96 max-w-full rounded-lg bg-base-300/50" />
      </div>

      {/* Mobile Skeleton Cards */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="card bg-base-100 rounded-2xl p-4 shadow-sm space-y-4"
          >
            <div className="flex items-start gap-3">
              <div className="w-16 h-16 rounded-2xl bg-base-300/70 shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-3/4 rounded bg-base-300/70" />
                <div className="h-3 w-1/2 rounded bg-base-300/50" />
                <div className="h-4 w-24 rounded bg-base-300/70" />
              </div>
            </div>
            <div className="h-12 w-full rounded-xl bg-base-200/70" />
            <div className="flex justify-between items-center pt-1">
              <div className="h-8 w-24 rounded bg-base-300/50" />
              <div className="h-6 w-20 rounded-lg bg-base-300/60" />
            </div>
            <div className="h-10 w-full rounded-xl bg-base-300/60" />
          </div>
        ))}
      </div>

      {/* Desktop Skeleton Table */}
      <div className="hidden md:block overflow-hidden rounded-2xl bg-base-100 shadow-sm">
        <div className="bg-base-200/60 px-6 py-4 flex items-center justify-between gap-4">
          <div className="h-4 w-40 rounded bg-base-300/70" />
          <div className="h-4 w-24 rounded bg-base-300/70" />
          <div className="h-4 w-24 rounded bg-base-300/70" />
          <div className="h-4 w-24 rounded bg-base-300/70" />
          <div className="h-4 w-20 rounded bg-base-300/70" />
          <div className="h-4 w-24 rounded bg-base-300/70" />
        </div>

        <div className="divide-y divide-base-200/50">
          {[0, 1, 2, 3].map((row) => (
            <div
              key={row}
              className="px-6 py-5 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 min-w-[280px]">
                <div className="w-14 h-14 rounded-2xl bg-base-300/70 shrink-0" />
                <div className="space-y-2">
                  <div className="h-4 w-44 rounded bg-base-300/70" />
                  <div className="h-8 w-36 rounded-xl bg-base-200/80" />
                </div>
              </div>
              <div className="h-4 w-28 rounded bg-base-300/50" />
              <div className="h-4 w-20 rounded bg-base-300/70" />
              <div className="h-4 w-24 rounded bg-base-300/50" />
              <div className="h-6 w-20 rounded-lg bg-base-300/60" />
              <div className="h-9 w-24 rounded-xl bg-base-300/60" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function MyRentals() {
  const [rentals, setRentals] = useState<RentalRequest[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  // Fetch Tenant Rentals from backend
  useEffect(() => {
    const fetchMyRentals = async () => {
      try {
        const res = await axiosInstance.get("/rentals");
        const result = res.data;

        if (result.success) {
          setRentals(result.data);
        }
      } catch (error) {
        console.error("Failed to load rental requests", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyRentals();
  }, []);

  // SSLCommerz Payment Handler
  const handlePayment = async (rentalRequestId: string) => {
    setActionLoading(rentalRequestId);
    try {
      const res = await axiosInstance.post("/payments/create", { rentalRequestId });
      const result = res.data;

      if (result.success && result.data?.paymentUrl) {
        window.location.href = result.data.paymentUrl;
      } else {
        alert(result.message || "Payment session creation failed");
      }
    } catch (error: any) {
      alert(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong during payment initialization"
      );
    } finally {
      setActionLoading(null);
    }
  };

  // Status Badge Builder
  const renderStatusBadge = (status: RentalRequest["status"]) => {
    const badgeClasses: Record<RentalRequest["status"], string> = {
      PENDING:
        "bg-orange-50 text-orange-700 dark:bg-orange-950/30 dark:text-orange-400",
      APPROVED:
        "bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400",
      REJECTED:
        "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400",
      ACTIVE:
        "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400",
      COMPLETED:
        "bg-base-200 text-base-content/60 dark:bg-base-300 dark:text-base-content/60",
    };

    return (
      <span
        className={`badge badge-sm font-bold px-3 py-2.5 rounded-lg text-[11px] tracking-wide uppercase ${badgeClasses[status]}`}
      >
        {status}
      </span>
    );
  };

  // Action Buttons Builder (Reused for both table and card views)
  const renderActionButtons = (rental: RentalRequest) => {
    if (rental.status === "APPROVED") {
      return (
        <button
          onClick={() => handlePayment(rental.id)}
          disabled={actionLoading === rental.id}
          className="btn btn-primary btn-sm sm:btn-md gap-1.5 rounded-xl text-green-600 shadow-sm normal-case font-bold px-4 hover:scale-[1.02] active:scale-95 transition-transform w-full sm:w-auto"
        >
          {actionLoading === rental.id ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <CreditCard className="w-3.5 h-3.5" />
          )}
          Pay Now
        </button>
      );
    }

    if (rental.status === "ACTIVE") {
      return (
        <button
          onClick={() => alert("Review feature coming soon!")}
          className="btn btn-success btn-outline btn-sm sm:btn-md gap-1.5 rounded-xl normal-case font-bold px-4 w-full sm:w-auto"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          Leave Review
        </button>
      );
    }

    if (rental.status === "PENDING") {
      return (
        <span className="text-xs font-semibold px-2.5 py-1 bg-base-200/80 text-base-content/55 rounded-lg italic inline-block">
          Awaiting Host
        </span>
      );
    }

    if (rental.status === "REJECTED") {
      return (
        <span className="text-xs text-error/85 font-bold bg-error/10 px-2.5 py-1 rounded-lg inline-block">
          Declined
        </span>
      );
    }

    if (rental.status === "COMPLETED") {
      return (
        <span className="text-xs text-base-content/45 font-bold bg-base-200/80 px-2.5 py-1 rounded-lg inline-block">
          Closed
        </span>
      );
    }

    return null;
  };

  if (loading) {
    return <MyRentalsSkeleton />;
  }

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 px-4 py-4">
      {/* Header section */}
      <div className="flex flex-col gap-2 pb-4">
        <h1 className="text-2xl sm:text-3xl font-black flex items-center gap-3 text-base-content tracking-tight">
          <span className="p-2.5 rounded-2xl bg-primary/10 text-primary">
            <ClipboardList className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" />
          </span>
          My Rental Requests
        </h1>
        <p className="text-xs sm:text-sm text-base-content/60">
          Track your apartment applications, execution statuses, and complete payments securely.
        </p>
      </div>

      {rentals.length === 0 ? (
        <div className="card bg-base-100 p-8 sm:p-12 text-center flex flex-col items-center justify-center space-y-3 rounded-2xl shadow-sm">
          <div className="p-4 rounded-2xl bg-base-200/70">
            <ClipboardList className="w-12 h-12 text-base-content/30" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold">No Rental Requests Found</h3>
          <p className="text-xs sm:text-sm text-base-content/60 max-w-md">
            You haven&apos;t submitted any renting applications yet. Browse properties and tap request to see them here!
          </p>
        </div>
      ) : (
        <>
          {/* MOBILE VIEW: Card Layout */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {rentals.map((rental) => (
              <div
                key={rental.id}
                className="card bg-base-100 rounded-2xl p-4 shadow-sm space-y-4"
              >
                <div className="flex items-start gap-3">
                  <div className="avatar shrink-0">
                    <div className="rounded-2xl w-16 h-16 relative bg-base-200 overflow-hidden">
                      <Image
                        src={
                          rental.property.images?.[0] ||
                          "https://images.unsplash.com/photo-1564013799919-ab600027ffc6"
                        }
                        alt={rental.property.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="space-y-1 flex-1 min-w-0">
                    <h3 className="font-extrabold text-sm text-base-content line-clamp-1 hover:text-primary transition-colors cursor-pointer">
                      {rental.property.title}
                    </h3>
                    <div className="flex items-center gap-1 text-xs text-base-content/70">
                      <MapPin className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                      <span className="truncate">{rental.property.location}</span>
                    </div>
                    <div className="text-sm font-bold text-base-content pt-0.5">
                      ৳{rental.property.price.toLocaleString("en-BD")}{" "}
                      <span className="text-[10px] font-medium text-base-content/50">
                        /mo
                      </span>
                    </div>
                  </div>
                </div>

                {/* Landlord Info Stack */}
                <div className="flex flex-col gap-0.5 bg-base-200/50 px-3 py-2.5 rounded-xl text-xs">
                  <div className="text-[11px] text-base-content/70 font-semibold flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-primary shrink-0" />
                    Owner:{" "}
                    <span className="text-base-content font-bold">
                      {rental.property.landlord?.name || "Not Found"}
                    </span>
                  </div>
                  {rental.property.landlord?.email && (
                    <span className="text-[10px] text-base-content/45 pl-5 truncate">
                      {rental.property.landlord.email}
                    </span>
                  )}
                </div>

                {/* Date, Status and Actions Metadata */}
                <div className="flex justify-between items-center text-xs pt-2 bg-base-200/30 -mx-4 -mb-4 px-4 py-3 rounded-b-2xl">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase text-base-content/45 tracking-wider">
                      Move-in Date
                    </span>
                    <span className="font-semibold text-base-content/85">
                      {new Date(rental.moveInDate).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <div>{renderStatusBadge(rental.status)}</div>
                </div>

                {/* Actions Block for mobile */}
                <div className="pt-1">{renderActionButtons(rental)}</div>
              </div>
            ))}
          </div>

          {/* DESKTOP VIEW: Table Layout */}
          <div className="hidden md:block overflow-x-auto rounded-2xl bg-base-100 shadow-sm">
            <table className="table w-full border-collapse">
              <thead>
                <tr className="bg-base-200/60 text-base-content/80 text-xs font-bold uppercase tracking-wider">
                  <th className="py-4 pl-6 rounded-tl-2xl">Property / Owner</th>
                  <th className="py-4">Location</th>
                  <th className="py-4">Monthly Rent</th>
                  <th className="py-4">Move-in Date</th>
                  <th className="py-4">Status</th>
                  <th className="py-4 pr-6 text-right rounded-tr-2xl">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-base-200/50">
                {rentals.map((rental) => (
                  <tr
                    key={rental.id}
                    className="hover:bg-base-200/30 transition-all duration-150"
                  >
                    {/* Property Details Column */}
                    <td className="py-5 pl-6 min-w-[280px]">
                      <div className="flex items-center gap-4">
                        <div className="avatar shrink-0">
                          <div className="rounded-2xl w-14 h-14 relative bg-base-200 overflow-hidden">
                            <Image
                              src={
                                rental.property.images?.[0] ||
                                "https://images.unsplash.com/photo-1564013799919-ab600027ffc6"
                              }
                              alt={rental.property.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <div className="font-extrabold text-base text-base-content line-clamp-1 hover:text-primary transition-colors cursor-pointer">
                            {rental.property.title}
                          </div>
                          <div className="flex flex-col gap-0.5 bg-base-200/50 px-3 py-1.5 rounded-xl max-w-fit">
                            <div className="text-[11px] text-base-content/70 font-semibold flex items-center gap-1.5">
                              <User className="w-3 h-3 text-primary shrink-0" />
                              Owner:{" "}
                              <span className="text-base-content font-bold">
                                {rental.property.landlord?.name || "Not Found"}
                              </span>
                            </div>
                            {rental.property.landlord?.email && (
                              <span className="text-[10px] text-base-content/45 pl-4.5 truncate max-w-[180px]">
                                {rental.property.landlord.email}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Location Column */}
                    <td className="py-5 text-sm text-base-content/70 min-w-[160px]">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-neutral-400 shrink-0" />
                        <span
                          className="truncate max-w-[150px]"
                          title={rental.property.location}
                        >
                          {rental.property.location}
                        </span>
                      </div>
                    </td>

                    {/* Price Column */}
                    <td className="py-5 text-sm font-bold text-base-content min-w-[120px]">
                      ৳{rental.property.price.toLocaleString("en-BD")}{" "}
                      <span className="text-[10px] font-medium text-base-content/50">
                        /mo
                      </span>
                    </td>

                    {/* Date Column */}
                    <td className="py-5 text-sm font-medium text-base-content/70 min-w-[110px]">
                      {new Date(rental.moveInDate).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>

                    {/* Status Badge Column */}
                    <td className="py-5 min-w-[110px]">
                      {renderStatusBadge(rental.status)}
                    </td>

                    {/* Actions Column */}
                    <td className="py-5 pr-6 text-right min-w-[130px]">
                      {renderActionButtons(rental)}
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