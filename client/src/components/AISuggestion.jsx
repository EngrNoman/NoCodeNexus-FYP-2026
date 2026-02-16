import { useState, useRef } from "react"
import axios from "axios"
import { Sparkles, X } from "lucide-react"
import { toast } from "react-toastify"

const AISuggestion = ({ fileId, baseUrl }) => {
  const [loading, setLoading] = useState(false)
  const [position, setPosition] = useState({ x: 30, y: 120 })
  const [openDrawer, setOpenDrawer] = useState(false)
  const [aiData, setAiData] = useState(null)
  const [isDragging, setIsDragging] = useState(false)

  const offset = useRef({ x: 0, y: 0 })
  const dragStartPos = useRef({ x: 0, y: 0 })

  /* ------------------ API CALL ------------------ */
  const handleAISuggestion = async () => {
    if (isDragging) return

    try {
      setLoading(true)

      console.log("🚀 Calling AI API with:", {
        url: `${baseUrl}/ai/recommend`,
        fileId: fileId
      })

      const token = localStorage.getItem("token")

      const res = await axios.post(
        `${baseUrl}/ai/recommend`, 
        { file_id: fileId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      )

      console.log("✅ AI API Response:", res.data)

      if (res.data?.success) {
        setAiData(res.data.data)
        setOpenDrawer(true)
        toast.success("AI suggestions generated ✨")
      } else {
        toast.error(res.data?.message || "Failed to get AI suggestions")
      }
    } catch (err) {
      console.error("❌ AI API Error:", err)
      console.error("Error Response:", err.response?.data)
      
      const errorMessage = 
        err.response?.data?.message || 
        err.response?.data?.error ||
        err.message ||
        "Failed to get AI suggestions"
      
      toast.error(errorMessage, {
        style: {
          background: "#ef4444",
          color: "#ffffff",
        },
        autoClose: 5000,
      })
    } finally {
      setLoading(false)
    }
  }

  /* ------------------ DRAG LOGIC ------------------ */
  const handleMouseDown = (e) => {
    e.preventDefault()
    
    setIsDragging(false)
    dragStartPos.current = { x: e.clientX, y: e.clientY }
    
    offset.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseup", handleMouseUp)
  }

  const handleMouseMove = (e) => {
    // Check if mouse moved more than 5px to consider it a drag
    const moved = Math.abs(e.clientX - dragStartPos.current.x) > 5 || 
                  Math.abs(e.clientY - dragStartPos.current.y) > 5
    
    if (moved) {
      setIsDragging(true)
    }
    
    setPosition({
      x: e.clientX - offset.current.x,
      y: e.clientY - offset.current.y,
    })
  }

  const handleMouseUp = () => {
    document.removeEventListener("mousemove", handleMouseMove)
    document.removeEventListener("mouseup", handleMouseUp)
    
    // Reset drag state after a small delay
    setTimeout(() => {
      setIsDragging(false)
    }, 50)
  }

  const handleButtonClick = (e) => {
    // Only trigger API if not dragging
    if (!isDragging) {
      handleAISuggestion()
    }
  }

  return (
    <>
      {/* MAGIC BUTTON */}
      <div
        onMouseDown={handleMouseDown}
        style={{ 
          left: position.x, 
          top: position.y,
          position: 'fixed',
          zIndex: 9998,
          cursor: isDragging ? 'grabbing' : 'grab',
          userSelect: 'none'
        }}
        className="group"
      >
        {/* Tooltip */}
        <div className="
          absolute -top-10 left-1/2 -translate-x-1/2
          opacity-0 group-hover:opacity-100
          transition pointer-events-none
          bg-black text-white text-xs px-3 py-1 rounded-lg whitespace-nowrap
        ">
          AI Suggestion
        </div>

        {/* Button */}
        <button
          onClick={handleButtonClick}
          disabled={loading}
          style={{ cursor: 'pointer', pointerEvents: 'auto' }}
          className="
            relative w-14 h-14 rounded-full
            bg-gradient-to-r from-orange-400 to-orange-600
            flex items-center justify-center
            text-white shadow-2xl
            hover:scale-110 transition
            disabled:opacity-60 disabled:cursor-not-allowed
          "
        >
          {!loading && (
            <span className="absolute inline-flex h-full w-full rounded-full
              bg-orange-600 opacity-75 animate-ping" />
          )}

          {loading ? (
            <span className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
          ) : (
            <Sparkles size={26} className="relative z-10" />
          )}
        </button>
      </div>

      {/* Backdrop Overlay */}
      {openDrawer && (
        <div 
          style={{ zIndex: 9998 }}
          className="fixed inset-0 bg-black/50"
          onClick={() => setOpenDrawer(false)}
        />
      )}

      {/* DRAWER - Only shows when there's data */}
      {openDrawer && aiData && (
        <div
          style={{ zIndex: 9999 }}
          className="fixed top-0 right-0 h-full w-[420px] bg-[#0d1117] text-white shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Sparkles className="text-orange-400" size={20} />
              AI Dataset Suggestions
            </h2>
            <button 
              onClick={() => setOpenDrawer(false)}
              className="hover:bg-gray-800 p-1 rounded transition"
            >
              <X className="hover:text-red-400" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto h-[calc(100vh-80px)] space-y-6">
            {/* Column Suggestions */}
            {aiData?.columns && aiData.columns.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">
                  Column Processing
                </h3>
                {aiData.columns.map((col, idx) => (
                  <div
                    key={idx}
                    className="bg-[#161b22] border border-gray-700 rounded-xl p-4 mb-3 hover:border-orange-500/50 transition"
                  >
                    <h3 className="font-semibold text-orange-400">
                      {col.name}
                    </h3>

                    <ul className="text-sm mt-2 space-y-1 text-gray-300">
                      <li><span className="text-gray-500">Missing:</span> {col.missing_action}</li>
                      <li><span className="text-gray-500">Outliers:</span> {col.outlier_action}</li>
                      <li><span className="text-gray-500">Scaling:</span> {col.scale}</li>
                      <li><span className="text-gray-500">Encoding:</span> {col.encode}</li>
                    </ul>

                    <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                      {col.explanation}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Feature Engineering Suggestions */}
            {aiData?.feature_suggestions && aiData.feature_suggestions.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">
                  Feature Engineering
                </h3>
                {aiData.feature_suggestions.map((feat, idx) => (
                  <div
                    key={idx}
                    className="bg-[#161b22] border border-gray-700 rounded-xl p-4 mb-3 hover:border-orange-500/50 transition"
                  >
                    <h3 className="font-semibold text-orange-400">
                      {feat.name}
                    </h3>
                    
                    <code className="text-xs bg-black/40 px-2 py-1 rounded mt-2 block text-green-400 font-mono">
                      {feat.formula}
                    </code>
                    
                    <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                      {feat.explanation}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default AISuggestion