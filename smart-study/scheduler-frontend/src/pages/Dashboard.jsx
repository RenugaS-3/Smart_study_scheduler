import React from "react";
import { motion } from "framer-motion";
import { Line } from "rc-progress";

const Dashboard = ({ user }) => {
  return (
    <main className="max-w-7xl mx-auto px-6 py-16 min-h-screen bg-gradient-to-br from-white to-blue-50">
      {/* Header Section */}
      <motion.div
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-14"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h2 className="text-4xl font-bold text-gray-900">
            Hi, {user?.name || "Student"} 👋
          </h2>
          <p className="text-gray-500 mt-2 text-sm">
            Ready to make today more productive and meaningful?
          </p>
        </div>

        <div className="mt-5 sm:mt-0 bg-indigo-100 px-6 py-2.5 rounded-full text-sm font-medium text-indigo-700 shadow-inner">
          Streak: <span className="font-semibold text-indigo-600">3 days 🔥</span>
        </div>
      </motion.div>

      {/* Dashboard Grid */}
      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-10">
        {/* Schedule Card */}
        <motion.div
          className="p-6 rounded-2xl bg-gradient-to-br from-indigo-50 to-white border border-gray-200 hover:border-indigo-300 transition-all duration-300"
          whileHover={{ scale: 1.02 }}
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            📅 Today's Schedule
          </h3>
          <div className="space-y-3 text-sm text-gray-600">
            {[
              { time: "09:00", subject: "Mathematics", topic: "Integration Practice" },
              { time: "11:00", subject: "DSA", topic: "Arrays" },
              { time: "14:00", subject: "Physics", topic: "Numerical Problems" },
            ].map((task, index) => (
              <div
                key={index}
                className="flex justify-between items-center bg-white border border-gray-100 rounded-lg px-4 py-3 hover:border-indigo-200 transition-all duration-200"
              >
                <span>{`${task.time} — ${task.subject}`}</span>
                <span className="text-indigo-500 text-xs font-medium">
                  {task.topic}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* AI Suggestions */}
        <motion.div
          className="p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-white border border-gray-200 hover:border-purple-300 transition-all duration-300"
          whileHover={{ scale: 1.02 }}
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            🤖 AI Suggestions
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            💡 Try a{" "}
            <span className="text-indigo-500 font-medium">
              25-minute focused session
            </span>{" "}
            for your hardest topic, followed by a{" "}
            <span className="text-pink-500 font-medium">5-minute break</span>.
            Stay consistent, hydrated, and keep tracking your wins!
          </p>
          <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
            <p className="text-gray-700 text-sm font-medium mb-2">Today's Focus Progress</p>
            <Line percent={65} strokeWidth={4} strokeColor="#6366F1" trailColor="#E0E7FF" />
            <p className="text-xs text-gray-500 mt-1">65% completed</p>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          className="p-6 rounded-2xl bg-gradient-to-br from-pink-50 to-white border border-gray-200 hover:border-pink-300 transition-all duration-300"
          whileHover={{ scale: 1.02 }}
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            ⚡ Quick Actions
          </h3>
          <div className="flex flex-col gap-3">
            <button className="px-5 py-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-sm font-medium hover:opacity-90 transition-all duration-300">
              ➕ Add Task
            </button>
            <button className="px-5 py-2.5 rounded-full bg-white border border-gray-200 text-gray-700 text-sm font-medium hover:border-indigo-400 hover:text-indigo-600 transition-all duration-300">
              📅 Generate Plan
            </button>
            <button className="px-5 py-2.5 rounded-full bg-white border border-gray-200 text-gray-700 text-sm font-medium hover:border-pink-400 hover:text-pink-500 transition-all duration-300">
              🔄 Sync Calendar
            </button>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="lg:col-span-3 mt-10 bg-white rounded-2xl p-6 border border-gray-200 hover:border-indigo-200 transition-all duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">📊 Weekly Overview</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4 rounded-xl bg-indigo-50">
              <p className="text-sm text-gray-500">Total Study Hours</p>
              <h4 className="text-2xl font-bold text-indigo-600 mt-1">27 hrs</h4>
            </div>
            <div className="text-center p-4 rounded-xl bg-purple-50">
              <p className="text-sm text-gray-500">Tasks Completed</p>
              <h4 className="text-2xl font-bold text-purple-600 mt-1">12</h4>
            </div>
            <div className="text-center p-4 rounded-xl bg-pink-50">
              <p className="text-sm text-gray-500">Streak Consistency</p>
              <h4 className="text-2xl font-bold text-pink-600 mt-1">3 days</h4>
            </div>
          </div>
        </motion.div>

        {/* Motivation Section */}
        <motion.div
          className="lg:col-span-3 mt-10 bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-2xl p-8 text-center border border-gray-200 shadow-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-xl font-semibold text-gray-800 mb-3">💬 Daily Motivation</h3>
          <p className="text-gray-600 text-sm italic">
            “Success doesn’t come from what you do occasionally, it comes from what you do consistently.”
          </p>
        </motion.div>
      </div>
    </main>
  );
};

export default Dashboard;
