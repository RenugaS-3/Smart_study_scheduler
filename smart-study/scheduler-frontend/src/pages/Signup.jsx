import React, { useState } from "react";
import { motion } from "framer-motion";
import AuthCard from "../components/AuthCard";

const Signup = ({ onLogin, setRoute }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    setError("");
    if (!name || !email || !password) return setError("Please fill in all fields.");
    if (!email.includes("@")) return setError("Please enter a valid email.");
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    onLogin({ name, email });
    setRoute("dashboard");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-white to-blue-50">
      <AuthCard title="Create your account ✨">
        <motion.form
          onSubmit={submit}
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <label className="block text-sm">
            <span className="text-gray-700 mb-1 block font-medium">Full name</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg bg-white border border-gray-300 text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-indigo-400 focus:outline-none transition-all duration-300"
              placeholder="Your full name"
            />
          </label>

          <label className="block text-sm">
            <span className="text-gray-700 mb-1 block font-medium">Email</span>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg bg-white border border-gray-300 text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-indigo-400 focus:outline-none transition-all duration-300"
              placeholder="you@example.com"
            />
          </label>

          <label className="block text-sm">
            <span className="text-gray-700 mb-1 block font-medium">Password</span>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              className="w-full px-4 py-2.5 rounded-lg bg-white border border-gray-300 text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-indigo-400 focus:outline-none transition-all duration-300"
              placeholder="Choose a password"
            />
          </label>

          {error && (
            <motion.div
              className="text-sm text-red-500 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {error}
            </motion.div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-6">
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold shadow-sm hover:opacity-90 transition-all duration-300"
            >
              Sign up
            </button>

            <button
              type="button"
              onClick={() => setRoute("login")}
              className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold shadow-sm hover:opacity-90 transition-all duration-300"
            >
              Already have an account?
            </button>
          </div>
        </motion.form>
      </AuthCard>
    </div>
  );
};

export default Signup;
