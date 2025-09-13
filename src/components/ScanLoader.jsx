import React from "react";

export default function ScanLoader({ darkMode }) {
  return (
    <div
      className={`rounded-xl p-6 shadow-lg animate-pulse border transition-all duration-300 ${
        darkMode
          ? "bg-[#013241] border-[#04515d] text-sky-100"
          : "bg-sky-100 border-sky-300 text-sky-900"
      }`}
    >
      <h3
        className={`text-xl font-bold mb-4 tracking-wider ${
          darkMode ? "text-sky-100" : "text-sky-900"
        }`}
      >
        Scanning your code...
      </h3>

      <div className="space-y-4">
        <div
          className={`h-6 rounded ${
            darkMode ? "bg-[#1e4b56]" : "bg-sky-200"
          }`}
        ></div>
        <div
          className={`h-6 rounded ${
            darkMode ? "bg-[#1e4b56]" : "bg-sky-200"
          }`}
        ></div>
        <div
          className={`h-6 rounded ${
            darkMode ? "bg-[#1e4b56]" : "bg-sky-200"
          }`}
        ></div>
        <div
          className={`h-6 w-2/3 rounded ${
            darkMode ? "bg-[#1e4b56]" : "bg-sky-200"
          }`}
        ></div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
        <div
          className={`h-20 rounded-lg ${
            darkMode ? "bg-[#1e4b56]" : "bg-sky-200"
          }`}
        ></div>
        <div
          className={`h-20 rounded-lg ${
            darkMode ? "bg-[#1e4b56]" : "bg-sky-200"
          }`}
        ></div>
        <div
          className={`h-20 rounded-lg ${
            darkMode ? "bg-[#1e4b56]" : "bg-sky-200"
          }`}
        ></div>
      </div>
    </div>
  );
}
