"use client"

interface TimeTableDisplayProps {
  tableData: string[][] | null
  onSave: () => void
  onPrint: () => void
  formData: {
    startTime: string
    endTime: string
    interval: number
    rows: number
  }
}

export default function TimeTableDisplay({ tableData, onSave, onPrint, formData }: TimeTableDisplayProps) {
  if (!tableData) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 h-full flex items-center justify-center">
        <div className="text-center py-20">
          <svg className="w-24 h-24 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <h3 className="text-xl font-semibold text-gray-400 mb-2">No Table Generated Yet</h3>
          <p className="text-gray-500">Configure your settings and click "Generate Table" to begin</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Action Buttons */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 no-print">
        <div className="flex flex-wrap gap-3 justify-end">
          <button
            onClick={onSave}
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold border-2 border-blue-500 hover:bg-blue-50 transition-all duration-200 transform hover:scale-105 flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
              />
            </svg>
            <span>Save Table</span>
          </button>

          <button
            onClick={onPrint}
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
              />
            </svg>
            <span>Print Table</span>
          </button>
        </div>
      </div>

      {/* Table Display */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 print-area">
        <div className="mb-6 no-print">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Generated Time Table</h2>
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              {formData.startTime} - {formData.endTime}
            </span>
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 10h16M4 14h16M4 18h16"
                />
              </svg>
              {formData.rows} rows × 2 columns
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead className="no-print">
              <tr className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                <th className="px-6 py-4 text-left text-sm font-semibold border border-blue-400">Column 1</th>
                <th className="px-6 py-4 text-left text-sm font-semibold border border-blue-400">Column 2</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, rowIndex) => (
                <tr key={rowIndex} className={rowIndex % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                  {row.map((cell, cellIndex) => {
                    const isFirst = rowIndex === 0 && cellIndex === 0
                    const isLast = rowIndex === tableData.length - 1 && cellIndex === 1

                    return (
                      <td
                        key={cellIndex}
                        className={`px-6 py-4 border border-gray-300 text-lg font-medium transition-colors duration-200 hover:bg-blue-50 ${
                          isFirst || isLast ? "bg-blue-100 text-blue-800 font-bold" : "text-gray-700"
                        }`}
                      >
                        <div className="flex items-center">
                          <svg
                            className="w-5 h-5 mr-2 text-blue-500 flex-shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          <span className="whitespace-nowrap">{cell}</span>
                          {isFirst && <span className="ml-2 text-xs text-blue-600 whitespace-nowrap">(Start)</span>}
                          {isLast && <span className="ml-2 text-xs text-blue-600 whitespace-nowrap">(End)</span>}
                        </div>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary Stats */}
        <div className="mt-6 grid grid-cols-3 gap-4 no-print">
          <div className="bg-blue-50 rounded-lg p-4 text-center border border-blue-200">
            <div className="text-2xl font-bold text-blue-600">{tableData.length}</div>
            <div className="text-sm text-gray-600">Total Rows</div>
          </div>
          <div className="bg-blue-50 rounded-lg p-4 text-center border border-blue-200">
            <div className="text-2xl font-bold text-blue-600">{tableData.length * 2}</div>
            <div className="text-sm text-gray-600">Total Cells</div>
          </div>
          <div className="bg-blue-50 rounded-lg p-4 text-center border border-blue-200">
            <div className="text-2xl font-bold text-blue-600">{formData.interval}m</div>
            <div className="text-sm text-gray-600">Interval</div>
          </div>
        </div>
      </div>
    </div>
  )
}
