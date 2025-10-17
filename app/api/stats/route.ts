import { sql } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const period = searchParams.get("period") || "all"

    let dateFilter = ""

    switch (period) {
      case "day":
        dateFilter = "WHERE date >= NOW() - INTERVAL '1 day'"
        break
      case "week":
        dateFilter = "WHERE date >= NOW() - INTERVAL '7 days'"
        break
      case "month":
        dateFilter = "WHERE date >= NOW() - INTERVAL '30 days'"
        break
      case "year":
        dateFilter = "WHERE date >= NOW() - INTERVAL '365 days'"
        break
    }

    const stats = await sql`
      SELECT 
        COALESCE(SUM(CASE WHEN type = 'depot' THEN amount ELSE -amount END), 0) as total_balance,
        COALESCE(SUM(CASE WHEN type = 'depot' THEN amount ELSE 0 END), 0) as total_depots,
        COALESCE(SUM(CASE WHEN type = 'retrait' THEN amount ELSE 0 END), 0) as total_retraits,
        COUNT(*) as transaction_count
      FROM transactions
      ${sql.unsafe(dateFilter)}
    `

    return NextResponse.json({
      totalBalance: Number(stats[0].total_balance),
      totalDepots: Number(stats[0].total_depots),
      totalRetraits: Number(stats[0].total_retraits),
      transactionCount: Number(stats[0].transaction_count),
    })
  } catch (error) {
    console.error("[v0] Error fetching stats:", error)
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 })
  }
}
