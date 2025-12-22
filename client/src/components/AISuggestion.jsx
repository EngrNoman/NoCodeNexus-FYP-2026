import { useState, useRef } from "react"
import axios from "axios"
import { Sparkles, X } from "lucide-react"
import { toast } from "react-toastify"

const AISuggestion = ({ fileId, baseUrl }) => {
  const [loading, setLoading] = useState(false)
  const [position, setPosition] = useState({ x: 30, y: 120 })
  const [openDrawer, setOpenDrawer] = useState(false)
  const [aiData, setAiData] = useState(null)

  const offset = useRef({ x: 0, y: 0 })

  /* ------------------ API CALL ------------------ */
  const handleAISuggestion = async () => {
    try {
      setLoading(true)

      const res = await axios.post(`${baseUrl}/ai/recommend`, {
        file_id: fileId,
      })

      if (res.data?.success) {
        setAiData(res.data.data)
        setOpenDrawer(true)
        toast.success("AI suggestions generated ✨")
      } else {
        toast.error("Failed to get AI suggestions")
      }
    } catch (err) {
      console.error(err)
      toast.error("AI Suggestion API error")
    } finally {
      setLoading(false)
    }
  }

  /* ------------------ DRAG LOGIC ------------------ */
  const handleMouseDown = (e) => {
    offset.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseup", handleMouseUp)
  }

  const handleMouseMove = (e) => {
    setPosition({
      x: e.clientX - offset.current.x,
      y: e.clientY - offset.current.y,
    })
  }

  const handleMouseUp = () => {
    document.removeEventListener("mousemove", handleMouseMove)
    document.removeEventListener("mouseup", handleMouseUp)
  }

  return (
    <>
      {/* MAGIC BUTTON */}
      <div
        onMouseDown={handleMouseDown}
        style={{ left: position.x, top: position.y }}
        className="fixed z-50 cursor-move group"
      >
        {/* Tooltip */}
        <div className="
          absolute -top-10 left-1/2 -translate-x-1/2
          opacity-0 group-hover:opacity-100
          transition
          bg-black text-white text-xs px-3 py-1 rounded-lg
        ">
          AI Suggestion
        </div>

        {/* Button */}
        <button
          onClick={handleAISuggestion}
          disabled={loading}
          className="
            relative w-14 h-14 rounded-full
            bg-gradient-to-r from-purple-600 to-indigo-600
            flex items-center justify-center
            text-white shadow-2xl
            hover:scale-110 transition
            disabled:opacity-60
          "
        >
          {/* Pulse animation */}
          {!loading && (
            <span className="absolute inline-flex h-full w-full rounded-full
              bg-indigo-500 opacity-75 animate-ping" />
          )}

          {loading ? (
            <span className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
          ) : (
            <Sparkles size={26} className="relative z-10" />
          )}
        </button>
      </div>

      {/* DRAWER */}
      <div
        className={`
          fixed top-0 right-0 h-full w-[420px] bg-[#0d1117]
          text-white z-50 shadow-2xl
          transform transition-transform duration-300
          ${openDrawer ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Sparkles className="text-purple-400" size={20} />
            AI Dataset Suggestions
          </h2>
          <button onClick={() => setOpenDrawer(false)}>
            <X className="hover:text-red-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4">
          {aiData?.columns?.map((col, idx) => (
            <div
              key={idx}
              className="bg-[#161b22] border border-gray-700 rounded-xl p-4"
            >
              <h3 className="font-semibold text-purple-400">
                {col.name}
              </h3>

              <ul className="text-sm mt-2 space-y-1 text-gray-300">
                <li>Missing: {col.missing_action}</li>
                <li>Outliers: {col.outlier_action}</li>
                <li>Scaling: {col.scale}</li>
                <li>Encoding: {col.encode}</li>
              </ul>

              <p className="text-xs text-gray-400 mt-2">
                {col.explanation}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default AISuggestion
