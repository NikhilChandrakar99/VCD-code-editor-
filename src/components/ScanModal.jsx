import React from "react";
import CloseIcon from "@mui/icons-material/Close";
import LanguageIcon from "@mui/icons-material/Language";
import BugReportIcon from "@mui/icons-material/BugReport";
import BarChartIcon from "@mui/icons-material/BarChart";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import FormatListNumberedIcon from "@mui/icons-material/FormatListNumbered";
import CategoryIcon from "@mui/icons-material/Category";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import TipsAndUpdatesIcon from "@mui/icons-material/TipsAndUpdates";

export default function ScanModal({ open, onClose, results = [], darkMode }) {
  if (!open) return null;

  const downloadCSV = (result) => {
    const headers = [
      "Language",
      "Vulnerability",
      "CVE Reference",
      "File Name",
      "Impact",
      "Line of Code",
      "Detection Accuracy",
      "Description",
      "Recommended Fix",
    ];
    const rows = [[
      result.language,
      result.vulnerability,
      result.CVE_Reference,
      result.File_Name,
      result.impact,
      result.Line_of_Code,
      result.Detection_Accuracy,
      result.Description,
      result.Recommended_Fix,
    ]];

    const csvContent = [headers, ...rows].map((e) => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `scan_result_${result.id}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 animate-fade-bg">
      {/* Modal card */}
      <div
        className={`relative w-full max-w-5xl rounded-2xl shadow-2xl p-6 flex flex-col gap-6 border animate-scale-in ${
          darkMode
            ? "bg-[#012933] border-[#04515d] text-sky-100"
            : "bg-[#729ba5] border-sky-200 text-sky-800"
        }`}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className={`absolute top-3 right-3 p-2 rounded-md transition ${
            darkMode ? "hover:bg-sky-800/20" : "hover:bg-sky-200/50"
          }`}
        >
          <CloseIcon className={darkMode ? "text-sky-200" : "text-sky-700"} />
        </button>

        <h3 className="text-2xl font-bold text-center">Scan Results</h3>
        <p
          className={`text-sm text-center ${
            darkMode ? "text-sky-300" : "text-sky-900/80"
          }`}
        >
          Summary of vulnerabilities found (static data for demo)
        </p>

        {/* Results */}
        <div className="flex flex-col gap-6">
          {results.map((r, index) => (
            <div
              key={r.id}
              className={`rounded-xl p-5 shadow-md border transition-all duration-500 ease-in-out hover:shadow-xl ${
                darkMode
                  ? "bg-[#013c4b] border-[#04515d]"
                  : "bg-[#65939e] border-sky-200"
              } animate-slide-up`}
              style={{ animationDelay: `${index * 0.1 + 0.2}s` }} // stagger effect
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <MiniCard
                  icon={<LanguageIcon className="text-sky-500" />}
                  label="Language"
                  value={r.language}
                  darkMode={darkMode}
                />
                <MiniCard
                  icon={<BugReportIcon className="text-red-500" />}
                  label="Vulnerability Name"
                  value={r.vulnerability}
                  darkMode={darkMode}
                />
                <MiniCard
                  icon={<BarChartIcon className="text-sky-400" />}
                  label="CVE_Reference"
                  value={r.CVE_Reference}
                  darkMode={darkMode}
                />
                <MiniCard
                  icon={<WarningAmberIcon className="text-yellow-500" />}
                  label="Impact"
                  value={r.impact}
                  darkMode={darkMode}
                />
                <MiniCard
                  icon={<FormatListNumberedIcon className="text-sky-500" />}
                  label="Line_of_Code"
                  value={r.Line_of_Code}
                  darkMode={darkMode}
                />
                <MiniCard
                  icon={<CategoryIcon className="text-sky-600" />}
                  label="Detection_Accuracy"
                  value={r.Detection_Accuracy}
                  darkMode={darkMode}
                />

                {/* Description and Recommended Fix */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 col-span-1 sm:col-span-2 lg:col-span-3">
                  <div
                    className={`relative flex flex-col gap-2 p-4 rounded-lg border shadow-sm transition-all duration-300 transform hover:shadow-lg hover:scale-[1.02] ${
                      darkMode
                        ? "bg-[#01404f] border-[#04515d] text-sky-100"
                        : "bg-[#6ba0ad] border-sky-200 text-white/80"
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold">
                      <LightbulbIcon className="text-amber-400" /> Description
                    </div>
                    <div>{r.Description}</div>
                  </div>

                  <div
                    className={`relative flex flex-col gap-2 p-4 rounded-lg border shadow-sm transition-all duration-300 transform hover:shadow-lg hover:scale-[1.02] ${
                      darkMode
                        ? "bg-[#01404f] border-[#04515d] text-sky-100"
                        : "bg-[#6ba0ad] border-sky-200 text-white/80"
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold">
                      <TipsAndUpdatesIcon className="text-green-400" /> Recommended_Fix
                    </div>
                    <div>{r.Recommended_Fix}</div>
                  </div>
                </div>
              </div>

              {/* Download Button */}
              <div className="flex justify-center mt-4">
                <button
                  onClick={() => downloadCSV(r)}
                  className={`relative overflow-hidden px-5 py-2 rounded-lg font-bold shadow-md transition-all duration-300 group ${
                    darkMode
                      ? "bg-[#0c535e] hover:bg-[#0f6977] text-white"
                      : "bg-[#45666e] hover:bg-[#6babbb] text-white"
                  }`}
                >
                  <span className="absolute inset-0 before:content-[''] before:absolute before:h-[150%] before:w-[50px] before:bg-white before:opacity-10 before:rotate-[25deg] before:-left-[75px] group-hover:before:left-[110%] before:transition-all before:duration-700 before:ease-in-out z-0" />
                  <span className="relative z-10">Download CSV</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes fade-bg {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-bg {
          animation: fade-bg 0.4s ease-out;
        }
        .animate-scale-in {
          animation: scale-in 0.4s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

// MiniCard Component
function MiniCard({ icon, label, value, darkMode }) {
  return (
    <div
      className={`relative flex flex-col gap-1 p-4 rounded-lg border shadow-sm transition-all duration-300 transform cursor-default 
        group hover:shadow-lg hover:scale-[1.02] ${
          darkMode
            ? "bg-[#01404f] border-[#04515d] text-sky-100"
            : "bg-[#6ba0ad] border-sky-200 text-white/80"
        }`}
    >
      <div className="flex items-center gap-2 font-semibold">
        {icon} {label}
      </div>
      <div>{value}</div>
    </div>
  );
}
