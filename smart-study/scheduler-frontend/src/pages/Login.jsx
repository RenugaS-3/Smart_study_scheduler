import React, { useState } from "react";
import AuthCard from "../components/AuthCard";

const Login = ({ onLogin, setRoute }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password) return setError("Please fill in all fields.");
    if (!email.includes("@")) return setError("Please enter a valid email.");
    onLogin({ name: "Renuga", email });
    setRoute("dashboard");
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100 flex items-center justify-center px-6">
      <div className="max-w-md w-full">
        {/* ---------- Auth Card ---------- */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
          <h2 className="text-3xl font-bold text-center mb-2 text-indigo-600">
            Welcome Back 👋
          </h2>
          <p className="text-gray-500 text-center mb-8">
            Log in to continue your smart study journey
          </p>

          <form onSubmit={submit} className="space-y-5">
            {/* Email */}
            <label className="block text-sm">
              <div className="text-gray-700 mb-1 font-medium">Email</div>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-gray-900 bg-white focus:ring-2 focus:ring-indigo-400 outline-none transition"
                placeholder="you@example.com"
              />
            </label>

            {/* Password */}
            <label className="block text-sm">
              <div className="text-gray-700 mb-1 font-medium">Password</div>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-gray-900 bg-white focus:ring-2 focus:ring-indigo-400 outline-none transition"
                placeholder="••••••••"
              />
            </label>

            {/* Error Message */}
            {error && (
              <div className="text-sm text-red-500 bg-red-50 p-2 rounded-md text-center">
                {error}
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold transition-transform hover:scale-105 shadow-md"
              >
                Login
              </button>

              <button
                type="button"
                onClick={() => setRoute("signup")}
                className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold shadow-sm hover:opacity-90 transition-all duration-300"
              >
                Create account
              </button>
            </div>
          </form>
        </div>

        {/* ---------- Extra: Tips or Quote ---------- */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p className="italic">
            “Success is the sum of small efforts, repeated day in and day out.”
          </p>
        </div>
      </div>
    </main>
  );
};

export default Login;
