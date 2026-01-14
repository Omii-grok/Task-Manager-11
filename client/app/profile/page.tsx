"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { useState, useEffect } from "react";
import api from "@/lib/api";
import Link from "next/link";

export default function Profile() {
    const { user, login } = useAuth();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        if (user) {
            setName(user.name);
            setEmail(user.email);
        }
    }, [user]);

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage("");
        setError("");
        try {
            const { data } = await api.put("/auth/profile", {
                name,
                email,
                password: password || undefined,
            });
            login(data.token, data); // Update context
            setMessage("Profile updated successfully");
            setPassword("");
        } catch (err: any) {
            setError(err.response?.data?.message || "Update failed");
        }
    };

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-gray-100 p-8">
                <div className="max-w-md mx-auto bg-white rounded-lg shadow p-8">
                    <Link href="/dashboard" className="text-blue-500 hover:underline mb-4 inline-block">&larr; Back to Dashboard</Link>
                    <h1 className="text-2xl font-bold mb-6 text-center">User Profile</h1>

                    {message && <p className="mb-4 text-green-500 text-center">{message}</p>}
                    {error && <p className="mb-4 text-red-500 text-center">{error}</p>}

                    <form onSubmit={handleUpdate}>
                        <div className="mb-4">
                            <label className="block text-gray-700 font-bold mb-2">Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full border p-2 rounded text-black"
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700 font-bold mb-2">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full border p-2 rounded text-black"
                            />
                        </div>
                        <div className="mb-6">
                            <label className="block text-gray-700 font-bold mb-2">New Password (optional)</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full border p-2 rounded text-black"
                                placeholder="Enter new password to change"
                            />
                        </div>
                        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                            Update Profile
                        </button>
                    </form>
                </div>
            </div>
        </ProtectedRoute>
    );
}
