"use client"

import { useState } from "react"
import TimeTableDisplay from "@/components/time-table-display"
import InputForm from "@/components/input-form"

export default function Home() {
  const [tableData, setTableData] = useState<string[][] | null>(null)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    startTime: "09:00",
    endTime: "17:00",
    interval: 30,
    rows: 8,
  })

  const handleGenerate = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      const data = await response.json()
      if (data.success) {
        setTableData(data.data)
      }
    } catch (error) {
      console.error("Error generating table:", error)
      alert("Error generating time table. Please check your inputs.")
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    if (!tableData) {
      alert("Please generate a table first!")
      return
    }

    try {
      const response = await fetch("/api/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          data: tableData,
        }),
      })
      const data = await response.json()
      if (data.success) {
        alert("Time table saved successfully!")
      }
    } catch (error) {
      console.error("Error saving table:", error)
      alert("Error saving time table.")
    }
  }

  const handlePrint = () => {
    if (!tableData) {
      alert("Please generate a table first!")
      return
    }
    window.print()
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-3">
            Time Table Generator
          </h1>
          <p className="text-gray-600 text-lg">Create professional time schedules with ease</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Form Section */}
          <div className="lg:col-span-1">
            <InputForm formData={formData} setFormData={setFormData} onGenerate={handleGenerate} loading={loading} />
          </div>

          {/* Display Section */}
          <div className="lg:col-span-2">
            <TimeTableDisplay tableData={tableData} onSave={handleSave} onPrint={handlePrint} formData={formData} />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500 text-sm">
          <p>Built with React, Next.js, & Tailwind CSS</p>
        </div>
      </div>
    </div>
  )
}
