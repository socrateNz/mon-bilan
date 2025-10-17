import { sql } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const period = searchParams.get("period") || "week"

    let groupBy = ""
    let dateFilter = ""

    switch (period) {
      case "day":
        groupBy = "DATE_TRUNC('hour', date)"
        dateFilter = "WHERE date >= NOW() - INTERVAL '1 day'"
        break
      case "week":
        groupBy = "DATE_TRUNC('day', date)"
        dateFilter = "WHERE date >= NOW() - INTERVAL '7 days'"
        break
      case "month":
        groupBy = "DATE_TRUNC('day', date)"
        dateFilter = "WHERE date >= NOW() - INTERVAL '30 days'"
        break
      case "year":
        groupBy = "DATE_TRUNC('month', date)"
        dateFilter = "WHERE date >= NOW() - INTERVAL '365 days'"
        break
    }

    const chartData = await sql`
      SELECT 
        ${sql.unsafe(groupBy)} as period,
        COALESCE(SUM(CASE WHEN type = 'depot' THEN amount ELSE 0 END), 0) as depots,
        COALESCE(SUM(CASE WHEN type = 'retrait' THEN amount ELSE 0 END), 0) as retraits
      FROM transactions
      ${sql.unsafe(dateFilter)}
      GROUP BY period
      ORDER BY period ASC
    `

    return NextResponse.json({ data: chartData })
  } catch (error) {
    console.error("[v0] Error fetching chart data:", error)
    return NextResponse.json({ error: "Failed to fetch chart data" }, { status: 500 })
  }
}
