"use client";

import { useState } from "react";
import api from "@/lib/axios";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async () => {
    try {
      const res = await api.post("/api/auth/register", {
        name,
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white">
      <h1 className="text-3xl font-bold mb-6">Register</h1>

      <input
        type="text"
        placeholder="Name"
        className="mb-3 p-2 rounded bg-gray-800 text-white placeholder-gray-400 border border-gray-600"

        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        className="mb-3 p-2 rounded bg-gray-800 text-white placeholder-gray-400 border border-gray-600"

        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="mb-3 p-2 rounded bg-gray-800 text-white placeholder-gray-400 border border-gray-600"

        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={handleRegister}
        className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
      >
        Register
      </button>

      {error && <p className="text-red-400 mt-3">{error}</p>}

      <p className="mt-4">
        Already have an account?{" "}
        <a href="/login" className="text-blue-400 underline">
          Login
        </a>
      </p>
    </div>
  );
}
