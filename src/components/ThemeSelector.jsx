import React, { useEffect, useRef, useState } from "react"
import { resumeTemplates } from "../data.js"
import { Check } from "lucide-react"
import { TemplateCard } from "./Cards"
import RenderResume from "./RenderResume"
import { DUMMY_RESUME_DATA } from "../data.js"
import Tabs from "./Tabs.jsx"

const TAB_DATA = [{ label: "Templates" }]

const ThemeSelector = ({ selectedTheme, setSelectedTheme, resumeData, onClose }) => {
  const resumeRef = useRef(null)
  const [baseWidth, setBaseWidth] = useState(800)
  const initialIndex = resumeTemplates.findIndex((t) => t.id === selectedTheme)
  const [selectedTemplate, setSelectedTemplate] = useState({
    theme: selectedTheme || resumeTemplates[0]?.id || "",
    index: initialIndex >= 0 ? initialIndex : 0,
  })
  const [tabValue, setTabValue] = useState("Templates")

  const handleThemeSelection = () => {
    setSelectedTheme(selectedTemplate.theme)
    onClose()
  }

  const updateBaseWidth = () => {
    if (resumeRef.current) setBaseWidth(resumeRef.current.offsetWidth)
  }

  useEffect(() => {
    updateBaseWidth()
    window.addEventListener("resize", updateBaseWidth)
    return () => window.removeEventListener("resize", updateBaseWidth)
  }, [])

  return (
    <div className="p-6 sm:p-10 bg-gradient-to-br from-white via-violet-50 to-fuchsia-50 rounded-3xl shadow-inner border border-violet-100">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-10">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Select Resume Theme</h2>
          <p className="text-sm text-gray-500 mt-1">
            Choose a template and preview it live before applying.
          </p>
        </div>
        <button
          className="group relative w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3
          font-semibold text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-2xl
          shadow-md hover:shadow-xl hover:scale-105 transition-all"
          onClick={handleThemeSelection}
        >
          <Check size={18} className="group-hover:rotate-12 transition-transform" />
          Apply Changes
        </button>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* LEFT - Template List */}
        <div className="lg:col-span-2 bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 shadow-sm">
          <Tabs tabs={TAB_DATA} activeTab={tabValue} setActiveTab={setTabValue} />

          <div
            className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[65vh] overflow-y-auto
            pr-2 scrollbar-thin scrollbar-thumb-violet-300 scrollbar-track-transparent"
          >
            {resumeTemplates.map((template, index) => (
              <div
                key={`templates_${index}`}
                onClick={() =>
                  setSelectedTemplate({ theme: template.id, index })
                }
                className={`cursor-pointer border rounded-xl overflow-hidden transition-all duration-200
                  hover:shadow-lg ${
                    selectedTemplate.index === index
                      ? "ring-2 ring-violet-500"
                      : "border-gray-200"
                  }`}
              >
                <img
                  src={template.thumbnailImg}
                  alt={`Template ${index + 1}`}
                  className="w-full h-40 object-cover"
                />
                <div
                  className={`flex items-center justify-center py-2 text-sm font-medium ${
                    selectedTemplate.index === index
                      ? "text-violet-700 bg-violet-50"
                      : "text-gray-600"
                  }`}
                >
                  {selectedTemplate.index === index ? "Selected" : "Preview"}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT - Preview */}
        <div
          className="lg:col-span-3 bg-white border border-gray-100 rounded-2xl shadow-sm p-4 sm:p-6 flex justify-center"
          ref={resumeRef}
        >
          <div className="w-full max-w-4xl border border-gray-200 rounded-xl overflow-hidden shadow-lg">
            <RenderResume
              templateId={selectedTemplate?.theme || ""}
              resumeData={resumeData || DUMMY_RESUME_DATA}
              containerWidth={baseWidth}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ThemeSelector
