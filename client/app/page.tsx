"use client";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push("/dashboard");
    }
  }, [user, loading, router]);

  if (loading) return <div className="flex justify-center items-center gap-4 min-h-screen">Loading...</div>;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-8 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 items-center text-center">
        <h1 className="text-4xl font-bold text-gray-800">Task Manager App</h1>
        <p className="text-lg text-gray-600 max-w-md">
          A scalable web application with authentication and task management dashboard.
        </p>
        <div className="flex gap-4">
          <Link
            href="/login"
            className="rounded-full bg-blue-600 text-white px-8 py-3 hover:bg-blue-700 transition"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-full border border-gray-300 px-8 py-3 hover:bg-gray-100 transition"
          >
            Register
          </Link>
        </div>
      </main>
    </div>
  );
}
