import React from "react";
import { motion } from "framer-motion";

const AuthCard = ({ title, children }) => {
  return (
    <motion.div
      className="min-h-[70vh] flex items-center justify-center px-4"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-lg p-8 sm:p-10">
        {/* --- Title --- */}
        <h2 className="text-3xl font-bold text-gray-800 mb-3 text-center tracking-tight">
          {title}
        </h2>

        {/* --- Subtitle --- */}
        <p className="text-sm text-gray-500 text-center mb-8">
          Quick access to your{" "}
          <span className="text-indigo-500 font-semibold">
            Smart Study Dashboard
          </span>
        </p>

        {/* --- Form or Child Content --- */}
        {children}

        {/* --- Decorative bottom line --- */}
        <div className="mt-10 border-t border-gray-100 pt-4 text-center">
          <p className="text-xs text-gray-400">
            © 2025 Smart Study — All rights reserved.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default AuthCard;
