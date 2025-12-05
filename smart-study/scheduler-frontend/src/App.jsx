import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Planner from "./pages/Planner";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";
import ExamPrepPage from "./pages/ExamPrePage";
import ReminderPage from "./pages/ReminderPage"; // ✅ New import

export default function App() {
  const [route, setRoute] = useState("home");
  const [user, setUser] = useState(null);

  const handleLogin = (u) => setUser(u);
  const handleLogout = () => {
    setUser(null);
    setRoute("home");
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 text-white transition-colors">
      {/* Navbar */}
      <Navbar route={route} setRoute={setRoute} user={user} />

      {/* Page Content */}
      <div className="w-full min-h-screen flex justify-center py-12">
        <div className="w-full max-w-[1400px] px-6 lg:px-12">
          {route === "home" && <Home setRoute={setRoute} />}

          {route === "login" && <Login onLogin={handleLogin} setRoute={setRoute} />}
          {route === "signup" && <Signup onLogin={handleLogin} setRoute={setRoute} />}

          {route === "dashboard" && user && <Dashboard user={user} />}
          {route === "dashboard" && !user && (
            <div className="p-10 rounded-2xl bg-slate-900/60 backdrop-blur-lg border border-slate-800 text-center max-w-lg mx-auto mt-24">
              <p className="text-slate-300 mb-6">Please login to view your dashboard.</p>
              <button
                onClick={() => setRoute("login")}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold hover:opacity-90 transition"
              >
                Login
              </button>
            </div>
          )}

          {route === "planner" && <Planner setRoute={setRoute} />} {/* ✅ Pass setRoute */}
          {route === "exam-prep" && <ExamPrepPage />}

          {route === "analytics" && <Analytics />}

          {route === "reminder" && <ReminderPage />} {/* ✅ New Route for Reminder */}

          {route === "profile" && user && <Profile user={user} onLogout={handleLogout} />}
          {route === "profile" && !user && (
            <div className="p-10 rounded-2xl bg-slate-900/60 backdrop-blur-lg border border-slate-800 text-center max-w-lg mx-auto mt-24">
              <p className="text-slate-300 mb-6">Please login to view your profile.</p>
              <button
                onClick={() => setRoute("login")}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold hover:opacity-90 transition"
              >
                Login
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 py-8 text-center text-slate-400 text-sm border-t border-slate-800">
        © {new Date().getFullYear()} Smart Study Scheduler
      </footer>
    </div>
  );
}
