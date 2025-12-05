import React from "react";

const Home = ({ setRoute }) => {
  return (
    <main className="min-h-screen bg-white text-gray-900 flex flex-col">
      {/* ---------- Hero Section ---------- */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* --- LEFT CONTENT --- */}
        <div className="space-y-6 text-center lg:text-left">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
            Plan Smart.{" "}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Study Smarter.
            </span>
          </h2>

          <p className="text-gray-700 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            An AI-powered scheduler that creates personalized study plans,
            tracks your daily progress, and helps you stay consistent with your learning goals.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4">
            <button
              onClick={() => setRoute("signup")}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold transition-transform hover:scale-105 active:scale-95 shadow-lg"
            >
              Get Started
            </button>

            <button
              onClick={() => setRoute("planner")}
              className="px-8 py-3 rounded-full border border-gray-300 text-gray-800 hover:bg-gray-100 transition-all shadow-sm"
            >
              Try Planner
            </button>
          </div>

          {/* Features */}
          <div className="mt-10 grid grid-cols-3 gap-4 text-center text-sm">
            <div className="p-4 rounded-xl bg-indigo-50 hover:bg-indigo-100 transition-all shadow-sm font-medium">
              AI Scheduling
            </div>
            <div className="p-4 rounded-xl bg-green-50 hover:bg-green-100 transition-all shadow-sm font-medium">
              Progress Tracking
            </div>
            <div className="p-4 rounded-xl bg-yellow-50 hover:bg-yellow-100 transition-all shadow-sm font-medium">
              Smart Reminders
            </div>
          </div>
        </div>

        {/* --- RIGHT CONTENT: MINI PLANNER PREVIEW --- */}
        <div className="w-full bg-gray-50 rounded-2xl p-6 shadow-lg border border-gray-200 hover:border-indigo-400 transition-all">
          <div className="text-sm text-gray-500 mb-4 flex justify-between">
            <span>Today</span>
            <span>Oct 22, 2025</span>
          </div>

          <div className="grid gap-4">
            {[
              { time: "09:00 — 10:30", task: "Mathematics — Integration Practice", type: "Focus" },
              { time: "11:00 — 12:00", task: "DSA — Arrays & Strings", type: "Practice" },
              { time: "14:00 — 15:00", task: "Physics — Problem Solving", type: "Review" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg bg-white hover:bg-gray-100 transition-all duration-200 shadow-sm"
              >
                <div>
                  <div className="text-gray-900 font-semibold">{item.time}</div>
                  <div className="text-gray-500 text-sm">{item.task}</div>
                </div>
                <div className="text-indigo-500 font-medium">{item.type}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Extra Sections ---------- */}
      {/* How it Works */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-8 text-center text-gray-900">How It Works</h3>
        <div className="grid lg:grid-cols-3 gap-10 text-center">
          <div className="p-6 rounded-xl bg-indigo-50 shadow-md hover:shadow-lg transition-all">
            <div className="text-indigo-500 text-2xl mb-4 font-bold">1</div>
            <h4 className="font-semibold text-lg mb-2">Create Your Plan</h4>
            <p className="text-gray-600">Set your subjects and goals, and our AI will create a personalized schedule for you.</p>
          </div>
          <div className="p-6 rounded-xl bg-green-50 shadow-md hover:shadow-lg transition-all">
            <div className="text-green-500 text-2xl mb-4 font-bold">2</div>
            <h4 className="font-semibold text-lg mb-2">Track Progress</h4>
            <p className="text-gray-600">Monitor your daily tasks, completion rates, and stay consistent with notifications.</p>
          </div>
          <div className="p-6 rounded-xl bg-yellow-50 shadow-md hover:shadow-lg transition-all">
            <div className="text-yellow-500 text-2xl mb-4 font-bold">3</div>
            <h4 className="font-semibold text-lg mb-2">Stay Motivated</h4>
            <p className="text-gray-600">Receive reminders and tips to keep you on track and motivated throughout your study journey.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50 py-20">
        <h3 className="text-3xl font-bold mb-12 text-center text-gray-900">What Students Say</h3>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 px-6">
          <div className="p-6 rounded-xl bg-white shadow-md hover:shadow-lg transition-all">
            <p className="text-gray-600 mb-4">"This AI planner transformed the way I study. I can finally stay consistent!"</p>
            <div className="font-semibold text-gray-900">— Renuka S.</div>
          </div>
          <div className="p-6 rounded-xl bg-white shadow-md hover:shadow-lg transition-all">
            <p className="text-gray-600 mb-4">"Easy to use and keeps me on track every day. Highly recommended!"</p>
            <div className="font-semibold text-gray-900">— Arjun K.</div>
          </div>
          <div className="p-6 rounded-xl bg-white shadow-md hover:shadow-lg transition-all">
            <p className="text-gray-600 mb-4">"The AI suggestions are spot on, and the UI looks amazing."</p>
            <div className="font-semibold text-gray-900">— Priya M.</div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h3 className="text-3xl font-bold mb-6 text-gray-900">Ready to Boost Your Productivity?</h3>
        <button
          onClick={() => setRoute("signup")}
          className="px-10 py-4 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold transition-transform hover:scale-105 active:scale-95 shadow-lg"
        >
          Get Started Now
        </button>
      </section>
    </main>
  );
};

export default Home;
