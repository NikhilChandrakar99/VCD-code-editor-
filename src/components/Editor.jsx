import React, { useMemo, useState } from "react";
import Editor from "react-simple-code-editor";
import Prism from "prismjs";

// Load desired language
import "prismjs/components/prism-javascript";
import "prismjs/themes/prism-tomorrow.css";

export default function CodeEditor({ code, setCode, loading, placeholder, darkMode }) {
  const lineNumbers = useMemo(() => {
    const lines = code.split("\n").length;
    return Array.from({ length: lines }, (_, i) => i + 1);
  }, [code]);

  // 🛠️ Settings state
  const [fontSize, setFontSize] = useState(14);
  const [fontFamily, setFontFamily] = useState("Inter, sans-serif");

  // 🎨 Fonts
  const fonts = [
    "Quintessential, cursive",
    "Inter, sans-serif",
    "Lucida Console, monospace",
    "Exo 2, sans-serif",
    "Shadows Into Light, cursive",
    "Space Mono, monospace",
    "Poppins, sans-serif",
    "Roboto Mono, monospace",
  ];

  return (
    <div
      className={`rounded-xl shadow-2xl p-4 border transition-all duration-500 ${
        darkMode
          ? "bg-[#033E3E] border-[#5E6190]"
          : "bg-[#87abd4] border-[#80a4da]"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div
          className={`text-sm font-semibold ${
            darkMode ? "text-sky-100" : "text-[#F8FAFC]"
          }`}
        >
          Editor
        </div>
        <div
          className={`text-xs ${
            darkMode ? "text-sky-300" : "text-[#E2E8F0]"
          }`}
        >
          {code.length} chars
        </div>
      </div>

      {/* ⚙️ Settings Toolbar */}
      <div className="flex flex-wrap gap-6 items-center mb-3 text-xs">
        {/* Range slider */}
        <label
          className={`flex items-center gap-2 ${
            darkMode ? "text-sky-200" : "text-gray-900"
          }`}
        >
          Font Size:
          <input
            type="range"
            min="13"
            max="28"
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className={`w-40 h-2 rounded-lg cursor-pointer appearance-none ${
              darkMode
                ? "bg-gradient-to-r from-sky-600 to-sky-400"
                : "bg-gradient-to-r from-[#ffffffcc] to-[#f0f4ff] border border-gray-400 shadow-sm backdrop-blur-md"
            }`}
            style={{
              accentColor: darkMode ? "#38bdf8" : "#2563eb", // nice blue thumb in light mode
            }}
          />
          <span className={darkMode ? "text-white" : "text-gray-900 font-semibold"}>
            {fontSize}px
          </span>
        </label>

        {/* Font select */}
        <label
          className={`flex items-center gap-2 ${
            darkMode ? "text-sky-200" : "text-gray-900"
          }`}
        >
          Font:
          <select
            value={fontFamily}
            onChange={(e) => setFontFamily(e.target.value)}
            className={`px-3 py-1.5 rounded-lg font-medium border transition-all duration-300 ${
              darkMode
                ? "bg-[#1e293b] text-sky-200 border-sky-500 hover:border-sky-300 hover:bg-[#0f172a]"
                : "bg-white/70 backdrop-blur-md text-gray-900 border border-gray-300 shadow-sm hover:shadow-md hover:border-gray-500"
            }`}
          >
            {fonts.map((f) => (
              <option key={f} value={f} style={{ fontFamily: f }}>
                {f.split(",")[0]}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Code Editor */}
      <div
        className={`flex overflow-hidden shadow-inner border transition-all duration-300 ${
          darkMode
            ? "bg-[#0A6969] border-[#7073A8]"
            : "bg-[#394060] border-[#2C314A]"
        }`}
        style={{ borderRadius: "8px" }}
      >
        {/* Line Numbers */}
        <div
          className={`text-sm font-mono py-3 px-2 select-none text-right border-r ${
            darkMode
              ? "bg-[#0A6969] text-sky-300 border-[#7073A8]"
              : ""
          }`}
          style={
            !darkMode
              ? { backgroundColor: "#4B4E73", color: "#CBD5E1", borderColor: "#394060" }
              : {}
          }
        >
          {lineNumbers.map((num) => (
            <div key={num} className="h-6 flex items-center justify-end">
              {num}
            </div>
          ))}
        </div>

        {/* Syntax Highlighted Editor */}
        <div className="w-full flex-1">
          <Editor
            value={code}
            onValueChange={setCode}
            highlight={(code) =>
              Prism.highlight(code, Prism.languages.javascript, "javascript")
            }
            padding={12}
            textareaClassName="outline-none"
            className={`h-full w-full transition-all duration-300 ${
              darkMode ? "text-sky-100" : "text-[#F8FAFC]"
            }`}
            style={{
              minHeight: "300px",
              height: "100%",
              lineHeight: "1.5rem",
              backgroundColor: darkMode ? "#1e3027" : "#5E6190",
              fontSize: `${fontSize}px`,
              fontFamily: fontFamily,
              textShadow: "0.5px 0.5px 0.5px rgba(0,0,0,0.3)",
              borderRadius: "0px",
            }}
          />
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div
          className={`mt-2 text-sm animate-pulse ${
            darkMode ? "text-sky-300" : "text-sky-100"
          }`}
        >
          🔍 Scanning in progress...
        </div>
      )}
    </div>
  );
}
