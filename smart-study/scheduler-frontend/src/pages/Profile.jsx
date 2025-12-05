import React, { useState } from "react";
import { motion } from "framer-motion";

const Profile = ({ user, onLogout }) => {
  const [name, setName] = useState(user?.name || "");
  const [email] = useState(user?.email || ""); // Email is read-only
  const [streak] = useState(3); // Example streak
  const [totalHours] = useState(27); // Example total hours
  const [message, setMessage] = useState("");

  const handleSave = () => {
    if (!name) {
      setMessage("Name cannot be empty.");
      return;
    }
    setMessage("Profile updated successfully!");
    // Add API call or parent state update here
  };

  return (
    <main className="max-w-7xl mx-auto px-6 py-16 min-h-screen bg-gradient-to-br from-white to-blue-50">
      {/* Header */}
      <motion.div
        className="mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-4xl font-bold text-gray-800 mb-2">Your Profile</h2>
        <p className="text-gray-500 text-sm">
          Manage your personal information and account settings
        </p>
      </motion.div>

      {/* Main Card */}
      <motion.div
        className="p-8 rounded-2xl bg-gradient-to-br from-indigo-50 to-white border border-gray-200 shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Profile Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Name */}
          <div>
            <label className="block text-sm text-gray-600 mb-1 font-medium">
              Full Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition shadow-sm"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm text-gray-600 mb-1 font-medium">
              Email
            </label>
            <input
              value={email}
              readOnly
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed shadow-sm"
            />
          </div>

          {/* Streak */}
          <div>
            <label className="block text-sm text-gray-600 mb-1 font-medium">
              Current Streak
            </label>
            <input
              value={`${streak} days`}
              readOnly
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-100 text-gray-500 cursor-not-allowed shadow-sm"
            />
          </div>

          {/* Total Hours */}
          <div>
            <label className="block text-sm text-gray-600 mb-1 font-medium">
              Total Study Hours
            </label>
            <input
              value={`${totalHours} hrs`}
              readOnly
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-100 text-gray-500 cursor-not-allowed shadow-sm"
            />
          </div>
        </div>

        {/* Feedback */}
        {message && (
          <div className="mt-4 text-sm text-green-600 font-medium">{message}</div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          <button
            onClick={handleSave}
            className="flex-1 px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-medium shadow-lg hover:opacity-90 transition-all duration-300"
          >
            Save Changes
          </button>
          <button
            onClick={onLogout}
            className="flex-1 px-6 py-3 rounded-full border border-gray-300 text-gray-700 hover:border-red-500 hover:text-red-500 transition-all duration-300 shadow-sm"
          >
            Logout
          </button>
        </div>
      </motion.div>

      {/* Motivational Section */}
      <motion.div
        className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-pink-50 via-purple-50 to-indigo-50 border border-gray-200 shadow-md text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Stay Motivated</h3>
        <p className="text-gray-600 text-sm italic">
          “Success is the sum of small efforts, repeated day in and day out.” – Robert Collier
        </p>
      </motion.div>
    </main>
  );
};

export default Profile;
