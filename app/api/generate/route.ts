export async function POST(request: Request) {
  try {
    const { startTime, endTime, interval, rows } = await request.json()

    // Generate time table data
    const data = generateTimeTable(startTime, endTime, interval, rows)

    return Response.json({ success: true, data })
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error"
    return Response.json({ success: false, error: message }, { status: 500 })
  }
}

function convertTo12Hour(time24: string): string {
  const [hours24, minutes] = time24.split(":").map(Number)
  const period = hours24 >= 12 ? "PM" : "AM"
  const hours12 = hours24 % 12 || 12
  return `${hours12}:${String(minutes).padStart(2, "0")} ${period}`
}

function generateTimeTable(startTime: string, endTime: string, interval: number, rows: number): string[][] {
  const data: string[][] = []

  // Parse start time
  const [startHour, startMin] = startTime.split(":").map(Number)
  const currentMinutes = startHour * 60 + startMin

  // Generate table using the specified interval
  for (let i = 0; i < rows; i++) {
    const row: string[] = []
    for (let j = 0; j < 2; j++) {
      const cellIndex = i * 2 + j

      // Calculate time for this cell
      const totalMinutes = currentMinutes + cellIndex * interval
      const hours = Math.floor(totalMinutes / 60) % 24
      const mins = totalMinutes % 60
      const time24 = `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`

      // Convert to 12-hour format
      row.push(convertTo12Hour(time24))
    }
    data.push(row)
  }

  return data
}
