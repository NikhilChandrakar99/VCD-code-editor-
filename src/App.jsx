import React, { useState } from "react"
import TopNav from "./components/TopNav"
import Editor from "./components/Editor"
import ScanModal from "./components/ScanModal"
import ScanLoader from "./components/ScanLoader"
import { FaFileCode, FaSearch, FaTrash } from "react-icons/fa"
import { motion } from "framer-motion"

export default function App() {
  const [code, setCode] = useState("")
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  const staticResults = [
    {
      id: 1,
      language: "Python",
      vulnerability: "SQL Injection",
      CVE_Reference: "CWE-89",
      File_Name: "app.py",
      impact: "low",
      Line_of_Code: "55",
      Description:
        "User input directly concatenated into SQL query, enabling injection attacks",
      Recommended_Fix:
        "Use parameterized queries: cursor.execute(SELECT_*_FROM_users_WHERE_id = ?, (user_id,))",
      Detection_Accuracy: "High",
    },
  ]

  const clear = () => setCode("")
  const handleScan = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setOpen(true)
    }, 2500)
  }

  const importFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (event) => setCode(event.target.result)
    reader.readAsText(file)
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-700 ${
        darkMode ? "bg-[#0a1a21] text-sky-100" : "bg-[#6999a3] text-sky-900"
      }`}
    >
      <TopNav darkMode={darkMode} setDarkMode={setDarkMode} />
      <main className="max-w-6xl mx-auto p-6 pt-28">
        <motion.h2
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={`text-3xl font-semibold mb-6 text-center ${
            darkMode ? "text-sky-100" : "text-[#d2d6da]"
          }`}
        >
          Code Editor
        </motion.h2>

        {loading ? (
          <ScanLoader darkMode={darkMode} />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className={`rounded-xl p-6 border transition-all duration-500 ${
              darkMode
                ? "bg-[#0b2a33]/30 backdrop-blur-xl border border-white/10 shadow-[0_0_35px_rgba(0,255,255,0.2)] hover:shadow-[0_0_60px_rgba(0,255,255,0.35)]"
                : "bg-[#6b99be]/40 backdrop-blur-xl border border-white/30 shadow-[0_0_25px_rgba(255,255,255,0.2)] hover:shadow-[0_0_50px_rgba(255,255,255,0.35)]"
            }`}
          >
            <Editor
              code={code}
              setCode={setCode}
              loading={loading}
              placeholder="Paste your code..."
              darkMode={darkMode}
            />

            {/* Buttons */}
            <motion.div
              className="flex justify-center gap-6 mt-6 flex-wrap"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { staggerChildren: 0.15 },
                },
              }}
            >
              {/* Scan Button (now same as other light buttons) */}
              <motion.button
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  visible: { opacity: 1, scale: 1 },
                }}
                onClick={handleScan}
                disabled={loading}
                className={`relative overflow-hidden px-5 py-2 rounded-lg font-semibold transform hover:scale-110 transition-all duration-300 flex items-center gap-2 disabled:opacity-50 group ${
                  darkMode
                    ? "bg-[#024b61]/60 hover:bg-[#035d79]/70 text-white border border-white/20 shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:shadow-[0_0_40px_rgba(0,255,255,0.5)]"
                    : "bg-[#347097]/60 hover:bg-[#3f87b8]/70 text-sky-100 backdrop-blur-lg border border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.25)] hover:shadow-[0_0_35px_rgba(255,255,255,0.35)]"
                }`}
              >
                <span className="absolute inset-0 before:content-[''] before:absolute before:h-[180%] before:w-[90px] before:bg-white before:opacity-25 before:rotate-[25deg] before:-left-[120px] group-hover:before:left-[130%] before:transition-all before:duration-700 before:ease-in-out z-0" />
                <span className="relative z-10 flex items-center gap-2">
                  <FaSearch /> Scan
                </span>
              </motion.button>

              {/* Import File Button */}
              <motion.label
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  visible: { opacity: 1, scale: 1 },
                }}
                className={`relative overflow-hidden px-5 py-2 rounded-lg transform hover:scale-105 transition-all duration-300 flex items-center gap-2 cursor-pointer group ${
                  darkMode
                    ? "bg-[#024b61]/60 hover:bg-[#035d79]/70 text-sky-100 border border-white/20 shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:shadow-[0_0_40px_rgba(0,255,255,0.5)]"
                    : "bg-[#347097]/60 hover:bg-[#3f87b8]/70 text-sky-100 backdrop-blur-lg border border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.25)] hover:shadow-[0_0_35px_rgba(255,255,255,0.35)]"
                }`}
              >
                <span className="absolute inset-0 before:content-[''] before:absolute before:h-[180%] before:w-[90px] before:bg-white before:opacity-25 before:rotate-[25deg] before:-left-[120px] group-hover:before:left-[130%] before:transition-all before:duration-700 before:ease-in-out z-0" />
                <span className="relative z-10 flex items-center gap-2">
                  <FaFileCode /> Import File
                </span>
                <input
                  type="file"
                  accept=".txt,.js,.php,.html,.css,.json,.py,.java,.c,.cpp"
                  className="hidden"
                  onChange={importFile}
                />
              </motion.label>

              {/* Clear Button */}
              <motion.button
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  visible: { opacity: 1, scale: 1 },
                }}
                onClick={clear}
                className={`relative overflow-hidden px-5 py-2 rounded-lg transform hover:scale-105 transition-all duration-300 flex items-center gap-2 group ${
                  darkMode
                    ? "bg-[#024b61]/60 hover:bg-[#035d79]/70 text-sky-100 border border-white/20 shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:shadow-[0_0_40px_rgba(0,255,255,0.5)]"
                    : "bg-[#347097]/60 hover:bg-[#3f87b8]/70 text-sky-100 backdrop-blur-lg border border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.25)] hover:shadow-[0_0_35px_rgba(255,255,255,0.35)]"
                }`}
              >
                <span className="absolute inset-0 before:content-[''] before:absolute before:h-[180%] before:w-[90px] before:bg-white before:opacity-25 before:rotate-[25deg] before:-left-[120px] group-hover:before:left-[130%] before:transition-all before:duration-700 before:ease-in-out z-0" />
                <span className="relative z-10 flex items-center gap-2">
                  <FaTrash /> Clear
                </span>
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </main>

      {/* Modal */}
      <ScanModal
        open={open}
        onClose={() => setOpen(false)}
        results={staticResults}
        darkMode={darkMode}
      />
    </div>
  )
}
