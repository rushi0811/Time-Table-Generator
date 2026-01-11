export async function POST(request: Request) {
  try {
    const { startTime, endTime, interval, rows, data } = await request.json()

    // Here you could save to a database if needed
    // For now, we just return success
    console.log("Time table saved:", { startTime, endTime, interval, rows, data })

    return Response.json({
      success: true,
      message: "Time table saved successfully",
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error"
    return Response.json({ success: false, error: message }, { status: 500 })
  }
}
