"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axiosInstance from "@/lib/axios";
import Cookies from "js-cookie";

const DEMO_CREDENTIALS = [
  {
    role: "Admin Demo",
    email: "ahsan@gmail.com",
    password: "Ahsan26",
  },
  {
    role: "Tenant Demo",
    email: "rahiyan@example.com",
    password: "Rahiyan@123",
  },
  {
    role: "Landlord Demo",
    email: "kobir@gmail.com",
    password: "Kobir26",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDemoFill = (email: string, password: string) => {
    setError("");
    setFormData({ email, password });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

   try {
  setLoading(true);
  const response = await axiosInstance.post("/auth/login",formData); 
  console.log(response.data);

  const apiResponse = response.data; 

  if (apiResponse?.success && apiResponse?.data?.accessToken) {
    const token = apiResponse.data.accessToken; 
    const user = apiResponse.data.user;

    // ১. কুকি সেট করা
    Cookies.set("token", token, { expires: 7 });
    console.log("Saved Token:", Cookies.get("token"));

    if (user) {
      Cookies.set("user", JSON.stringify(user), { expires: 7 });
    }

    const userRole = user?.role || "tenant"; 
    
    console.log("All Cookies:", document.cookie);

    router.push('/dashboard');
    router.refresh(); 
  } else {
    setError("Invalid response from server.");
  }
} catch (err: any) {
  setError(err.response?.data?.message || "Something went wrong. Try again.");
} finally {
  setLoading(false);
}
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Left Side: Real Reliable Unsplash Apartment Image */}
      <div 
        className="hidden md:flex md:w-1/2 bg-cover bg-center relative items-center justify-center p-12"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop')` }}
      >
        <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-[1px]"></div>
        <div className="relative z-10 text-white max-w-md">
          <h1 className="text-4xl font-extrabold tracking-tight mb-4 drop-shadow-md">Find Your Dream Nest</h1>
          <p className="text-lg text-slate-100 drop-shadow-md">Connecting landlords and premium tenants flawlessly. Manage your rentals with absolute peace of mind.</p>
        </div>
      </div>

      {/* Right Side: Form Section */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-8 bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Welcome Back</h2>
            <p className="mt-2 text-sm text-slate-500">Please enter your details to sign in</p>
          </div>

          {error && <p className="text-red-500 text-sm text-center bg-red-50 p-3 rounded-xl border border-red-100">{error}</p>}

          {/* Responsive Demo Credentials */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Demo Credentials
              </span>
              <span className="text-[11px] text-slate-400">Click to auto-fill</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {DEMO_CREDENTIALS.map((demo) => {
                const isSelected =
                  formData.email === demo.email && formData.password === demo.password;

                return (
                  <button
                    key={demo.role}
                    type="button"
                    onClick={() => handleDemoFill(demo.email, demo.password)}
                    className={`text-left rounded-lg border px-3 py-2 transition-all ${
                      isSelected
                        ? "border-blue-600 bg-blue-50/80 ring-1 ring-blue-600/20"
                        : "border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50/40"
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-800">{demo.role}</div>
                    <div className="text-[11px] text-slate-500 truncate">{demo.email}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700">Email Address</label>
              <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="example@rentnest.com" className="mt-1 w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-800" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700">Password</label>
              <div className="relative mt-1">
                <input type={showPassword ? "text" : "password"} name="password" required value={formData.password} onChange={handleChange} placeholder="••••••••" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-800" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm font-medium text-slate-400 hover:text-slate-600 focus:outline-none">
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 active:scale-[0.99] transition-all shadow-lg shadow-blue-500/20 disabled:bg-slate-300">
              {loading ? "Logging in..." : "Sign In"}
            </button>
          </form>

          <p className="text-center text-sm text-slate-600 mt-6">
            Don't have an account?{" "}
            <Link href="/auth/register" className="font-semibold text-blue-600 hover:underline">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}