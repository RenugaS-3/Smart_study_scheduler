import React from "react";
import NavLink from "./NavLink";

const Navbar = ({ route, setRoute, user }) => {
  return (
    <header className="w-full sticky top-0 z-50 bg-white/30 backdrop-blur-xl shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        
        {/* Logo Section */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setRoute("home")}>
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-extrabold text-2xl shadow-lg transform hover:scale-105 transition-all duration-300">
            ✨
          </div>
          <div className="flex flex-col leading-none">
            <h1 className="text-xl md:text-2xl font-extrabold">
              <span className="text-indigo-500">Smart</span>{" "}
              <span className="text-pink-500">Study</span>
            </h1>
            <p className="text-gray-500 text-xs md:text-sm font-medium">
              Plan <span className="text-indigo-500">smart</span>.{" "}
              <span className="text-pink-500">Study</span> smarter.
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex items-center gap-6 text-gray-700 font-semibold text-sm md:text-base">
          {["home", "dashboard", "planner", "analytics", "profile","exam-prep"].map((r) => (
            <NavLink
              key={r}
              active={route === r}
              onClick={() => setRoute(r)}
              className="relative hover:text-indigo-600 transition-colors duration-300"
            >
              <span className="capitalize">{r}</span>
              {route === r && (
                <span className="absolute left-0 -bottom-1 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full" />
              )}
            </NavLink>
          ))}

          {/* Login / User Button */}
          <div className="ml-4">
            {!user ? (
              <button
                onClick={() => setRoute("login")}
                className="px-5 py-1.5 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold shadow hover:opacity-90 transition"
              >
                Login
              </button>
            ) : (
              <span className="px-4 py-1.5 rounded-full border border-gray-300 text-gray-900 font-semibold shadow">
                {user.name}
              </span>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
