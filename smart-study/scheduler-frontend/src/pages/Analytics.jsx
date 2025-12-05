import React from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const Analytics = () => {
  // Dummy weekly progress data
  const data = [
    { day: "Mon", hours: 3 },
    { day: "Tue", hours: 5 },
    { day: "Wed", hours: 4 },
    { day: "Thu", hours: 6 },
    { day: "Fri", hours: 2 },
    { day: "Sat", hours: 7 },
    { day: "Sun", hours: 4 },
  ];

  return (
    <main className="min-h-screen bg-white text-gray-800 py-16 px-10 flex justify-center">
      <div className="w-full max-w-7xl">
        {/* Header */}
        <h2 className="text-4xl font-bold text-center mb-12">
          Progress & Analytics
        </h2>

        {/* Chart + Tips Section */}
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Weekly Progress Card */}
          <motion.div
            className="bg-white border border-gray-200 rounded-3xl shadow-md p-8 hover:shadow-lg transition-all"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-2xl font-semibold mb-6 text-gray-700">
              Weekly Progress
            </h3>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      borderRadius: "10px",
                      border: "1px solid #e5e7eb",
                    }}
                  />
                  <Bar
                    dataKey="hours"
                    fill="url(#colorGradient)"
                    radius={[10, 10, 0, 0]}
                  />
                  <defs>
                    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.9} />
                      <stop offset="95%" stopColor="#ec4899" stopOpacity={0.8} />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Performance Tips Card */}
          <motion.div
            className="bg-white border border-gray-200 rounded-3xl shadow-md p-8 hover:shadow-lg transition-all"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-2xl font-semibold mb-6 text-gray-700">
              Performance Tips
            </h3>
            <ul className="list-disc list-inside space-y-3 text-gray-600 leading-relaxed">
              <li>
                Use <span className="font-medium text-indigo-600">25/5 Pomodoro</span> sessions for focused study.
              </li>
              <li>
                Start your day with the{" "}
                <span className="font-medium text-purple-600">most challenging subjects</span>.
              </li>
              <li>Review your notes every 2 days for better retention.</li>
              <li>Take short breaks to stay refreshed and focused.</li>
              <li>Track progress weekly and adjust goals accordingly.</li>
            </ul>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 mt-14"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-white border border-gray-200 rounded-3xl shadow-md p-8 hover:shadow-lg transition-all">
            <p className="text-sm text-gray-500">Total Hours Studied</p>
            <h3 className="text-3xl font-bold text-indigo-600 mt-2">27 hrs</h3>
            <p className="text-xs text-gray-400 mt-1">This week</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-3xl shadow-md p-8 hover:shadow-lg transition-all">
            <p className="text-sm text-gray-500">Tasks Completed</p>
            <h3 className="text-3xl font-bold text-purple-600 mt-2">12</h3>
            <p className="text-xs text-gray-400 mt-1">Across all subjects</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-3xl shadow-md p-8 hover:shadow-lg transition-all">
            <p className="text-sm text-gray-500">Consistency Streak</p>
            <h3 className="text-3xl font-bold text-pink-600 mt-2">3 days</h3>
            <p className="text-xs text-gray-400 mt-1">Keep it up!</p>
          </div>
        </motion.div>
      </div>
    </main>
  );
};

export default Analytics;
