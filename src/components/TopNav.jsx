import React from "react";
import { FaSun, FaMoon } from "react-icons/fa"; // ✅ Import icons

export default function TopNav({ darkMode, setDarkMode }) {
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 shadow-md border-b transition-all duration-300 ${
        darkMode ? "bg-[#033E3E] border-[#6B6E9E]" : "bg-[#a7cad6]"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Project Name */}
        <h1
          className={`text-2xl md:text-3xl font-extrabold tracking-wider drop-shadow-sm ${
            darkMode
              ? "text-sky-100"
              : "bg-gradient-to-r from-sky-600 via-cyan-600 to-blue-700 bg-clip-text text-transparent"
          }`}
        >
          Vulnerable Code Detection
        </h1>

        {/* Dark Mode Toggle with Icon */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold shadow-md transition-all duration-300 ${
            darkMode
              ? "bg-[#0a6969] hover:bg-[#0b7a7a] text-white"
              : "bg-sky-100 hover:bg-sky-200 text-sky-900"
          }`}
        >
          {darkMode ? <FaSun /> : <FaMoon />} {/* 👈 Icon */}
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </nav>
  );
}
