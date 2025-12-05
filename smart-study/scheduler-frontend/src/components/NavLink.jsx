import React from "react";
import { motion } from "framer-motion";

const NavLink = ({ children, active, onClick }) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
        active
          ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg"
          : "text-slate-300 hover:text-white/90 hover:bg-slate-800/30"
      }`}
    >
      {children}
    </motion.button>
  );
};

export default NavLink;


