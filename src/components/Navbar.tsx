"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

type NavbarProps = {
  showAuth?: boolean;
};

export function Navbar({ showAuth = true }: NavbarProps) {
  const { user, loading } = useAuth();

  const logoHref = user ? "/dashboard" : "/";

  return (
    <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href={logoHref} className="flex items-center gap-2 font-semibold text-lg">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          <span className="gradient-text">VibeGuru</span>
        </Link>
        {showAuth && !loading && (
          <nav className="flex items-center gap-4 text-sm">
            {user ? (
              <>
                <span className="text-zinc-400 hidden sm:inline">
                  {user.displayName || user.email}
                </span>
                <Link
                  href="/dashboard"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 rounded-lg transition-colors"
                >
                  Dashboard
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-zinc-400 hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/dashboard"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 rounded-lg transition-colors"
                >
                  Get Started
                </Link>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
