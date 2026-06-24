"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export function HomeHeroCTA() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-12 w-64 mx-auto bg-zinc-800/50 rounded-xl animate-pulse" />
    );
  }

  if (user) {
    return (
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <p className="text-zinc-400 text-sm sm:mr-2">
          Welcome back, {user.displayName?.split(" ")[0] || "there"}!
        </p>
        <Link
          href="/dashboard"
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-8 py-3 rounded-xl transition-colors"
        >
          Go to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <Link
        href="/dashboard"
        className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-8 py-3 rounded-xl transition-colors"
      >
        Start Planning
      </Link>
      <Link
        href="/login"
        className="border border-zinc-700 hover:border-zinc-500 text-zinc-300 px-8 py-3 rounded-xl transition-colors"
      >
        Sign in with Google
      </Link>
    </div>
  );
}
