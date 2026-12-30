"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, BedDouble, Bath, ArrowRight } from "lucide-react";
import axiosInstance from "@/lib/axios";

interface Property {
  id: string;
  title: string;
  description: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  images: string[];
  status: "AVAILABLE" | "RENTED";
  category: {
    name: string;
  };
}

export default function FeaturedProperties() {
  const [featuredProperties, setFeaturedProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedProperties = async () => {
      try {
        const response = await axiosInstance.get("/properties");
        const allProperties: Property[] = response.data?.data || [];
        
     
        const latest = allProperties.slice(0, 6);
        setFeaturedProperties(latest);
      } catch (error) {
        console.error("Error fetching featured properties:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchFeaturedProperties();
  }, []);

  // Skeleton Loader for UX
  if (loading) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header Skeleton */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="h-9 sm:h-10 w-64 bg-gray-200 animate-pulse rounded-xl mx-auto md:mx-0"></div>
              <div className="h-4 w-80 max-w-full bg-gray-100 animate-pulse rounded-lg mx-auto md:mx-0"></div>
            </div>
            <div className="hidden md:block">
              <div className="h-11 w-44 bg-gray-200 animate-pulse rounded-xl"></div>
            </div>
          </div>

          {/* Grid View Skeleton */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[...Array(6)].map((_, index) => (
              <div
                key={index}
                className="card bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between"
              >
                <div className="aspect-[4/3] w-full bg-gray-200 animate-pulse"></div>

                <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="h-6 w-3/4 bg-gray-200 animate-pulse rounded-md"></div>
                    <div className="h-8 w-1/2 bg-gray-200 animate-pulse rounded-md"></div>
                    <div className="h-4 w-2/3 bg-gray-100 animate-pulse rounded-md"></div>
                  </div>

                  <div className="pt-3 flex flex-col gap-3">
                    <div className="flex gap-4">
                      <div className="h-4 w-16 bg-gray-100 animate-pulse rounded"></div>
                      <div className="h-4 w-16 bg-gray-100 animate-pulse rounded"></div>
                    </div>
                    <div className="h-12 w-full bg-gray-200 animate-pulse rounded-xl"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-base-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="text-center md:text-left space-y-2">
            <h2 className="text-3xl sm:text-4xl font-black text-base-content tracking-tight">
              Featured Properties
            </h2>
            <p className="text-base-content/60 text-sm max-w-md">
              Explore our latest premium spaces listed and verified across the marketplace.
            </p>
          </div>
          <div className="hidden md:block">
            <Link href="/properties" className="btn btn-outline btn-primary rounded-xl font-bold gap-2">
              View All Properties <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Grid View */}
        {featuredProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {featuredProperties.map((property) => (
              <div 
                key={property.id} 
                className="card bg-base-100 rounded-2xl shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between group"
              >
                {/* Image Container with next/image */}
                <figure className="aspect-[4/3] relative bg-base-200 w-full overflow-hidden">
                  <Image 
                    src={property.images?.[0] || "/placeholder.jpg"} 
                    alt={property.title} 
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    priority={false}
                  />
                  <span className={`absolute top-3 right-3 badge font-bold border-none px-3 py-2.5 shadow-sm text-xs ${
                    property.status === "AVAILABLE" ? "bg-success text-success-content" : "bg-error text-error-content"
                  }`}>
                    {property.status}
                  </span>
                  <span className="absolute bottom-3 left-3 bg-neutral/80 text-neutral-content backdrop-blur-md text-[11px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                    {property.category?.name || "Rental"}
                  </span>
                </figure>

                {/* Content Box */}
                <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-black text-lg text-base-content tracking-tight line-clamp-1">
                      {property.title}
                    </h3>
                    <p className="text-2xl font-black text-primary">
                      ৳{property.price.toLocaleString()}
                      <span className="text-xs font-semibold text-base-content/50">/mo</span>
                    </p>
                    <div className="flex items-center gap-1.5 text-base-content/60 text-xs">
                      <MapPin className="w-3.5 h-3.5 text-primary shrink-0" /> 
                      <span className="truncate">{property.location}</span>
                    </div>
                  </div>

                  {/* Amenities & Link */}
                  <div className="pt-3 flex flex-col gap-3">
                    <div className="flex gap-4 text-xs font-semibold text-base-content/70">
                      <div className="flex items-center gap-1">
                        <BedDouble className="w-4 h-4 text-primary" /> 
                        <span>{property.bedrooms} Beds</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Bath className="w-4 h-4 text-primary" /> 
                        <span>{property.bathrooms} Baths</span>
                      </div>
                    </div>
                    
                    <Link 
                      href={`/properties/${property.id}`} 
                      className="w-full h-12 rounded-xl bg-amber-300 hover:bg-amber-400 text-green-900 font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-4 h-4 text-green-900 shrink-0" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-base-100 p-12 text-center rounded-2xl max-w-md mx-auto">
            <h3 className="font-bold text-lg text-base-content">No properties available at the moment.</h3>
          </div>
        )}

        {/* Mobile View All Button */}
        <div className="text-center md:hidden pt-4">
          <Link href="/properties" className="btn btn-primary btn-block rounded-xl font-bold gap-2">
            View All Properties <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}