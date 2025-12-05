import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Planner = ({ setRoute }) => {
  const [subjects, setSubjects] = useState([]);
  const [name, setName] = useState("");
  const [hours, setHours] = useState(1);
  const [difficulty, setDifficulty] = useState("Medium");

  // Load saved data
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("subjects"));
    if (saved) setSubjects(saved);
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem("subjects", JSON.stringify(subjects));
  }, [subjects]);

  const add = (e) => {
    e.preventDefault();
    if (!name) return;
    setSubjects((prev) => [
      ...prev,
      { id: Date.now(), name, hours, difficulty },
    ]);
    setName("");
    setHours(1);
    setDifficulty("Medium");
  };

  const remove = (id) => setSubjects(subjects.filter((s) => s.id !== id));

  const getPriority = (hours, difficulty) => {
    if (difficulty === "Hard" || hours > 5) return "High";
    if (difficulty === "Medium") return "Medium";
    return "Low";
  };

  // ✅ Define the missing function
  const handleSetReminder = () => {
    setRoute("reminder"); // navigates to Reminder Page
  };

  return (
    <main className="min-h-screen bg-white text-gray-800 py-16 px-10 flex justify-center">
      <div className="w-full max-w-7xl">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-bold text-center flex-1">
            Study Planner
          </h2>

          {/* ✅ Working Reminder Button */}
          <button
            onClick={handleSetReminder}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full text-white font-semibold hover:opacity-90 transition"
          >
            🔔 Set Reminder
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Subjects List */}
          <div className="lg:col-span-2 bg-white border border-gray-200 rounded-3xl shadow-md p-8">
            <h3 className="text-2xl font-semibold mb-6 text-gray-700">
              Your Subjects
            </h3>
            <div className="space-y-5">
              {subjects.length > 0 ? (
                subjects.map((s) => (
                  <motion.div
                    key={s.id}
                    className="flex justify-between items-center bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div>
                      <div className="text-lg font-medium text-gray-800">
                        {s.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {s.hours} hour(s) • {s.difficulty}
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          getPriority(s.hours, s.difficulty) === "High"
                            ? "bg-red-100 text-red-700"
                            : getPriority(s.hours, s.difficulty) === "Medium"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {getPriority(s.hours, s.difficulty)}
                      </span>
                      <button
                        onClick={() => remove(s.id)}
                        className="text-red-500 hover:text-red-700 text-sm font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <p className="text-gray-500 text-sm text-center">
                  No subjects added yet.
                </p>
              )}
            </div>
          </div>

          {/* Add Subject Form */}
          <div className="bg-white border border-gray-200 rounded-3xl shadow-md p-8">
            <h3 className="text-2xl font-semibold mb-6 text-gray-700">
              Add Subject
            </h3>
            <form onSubmit={add} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Subject Name
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter subject"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Study Hours
                </label>
                <input
                  value={hours}
                  onChange={(e) => setHours(Number(e.target.value))}
                  type="number"
                  min={1}
                  max={12}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Difficulty
                </label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
                >
                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Hard</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-medium hover:opacity-90 transition"
              >
                Add Subject
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Planner;
