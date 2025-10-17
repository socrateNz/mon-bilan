import { sql } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const period = searchParams.get("period") || "all"
    const type = searchParams.get("type")

    let dateFilter = ""

    switch (period) {
      case "day":
        dateFilter = "AND date >= NOW() - INTERVAL '1 day'"
        break
      case "week":
        dateFilter = "AND date >= NOW() - INTERVAL '7 days'"
        break
      case "month":
        dateFilter = "AND date >= NOW() - INTERVAL '30 days'"
        break
      case "year":
        dateFilter = "AND date >= NOW() - INTERVAL '365 days'"
        break
    }

    const typeFilter = type ? `AND type = '${type}'` : ""

    const transactions = await sql`
      SELECT * FROM transactions 
      WHERE 1=1 ${sql.unsafe(dateFilter)} ${sql.unsafe(typeFilter)}
      ORDER BY date DESC
      LIMIT 100
    `

    return NextResponse.json({ transactions })
  } catch (error) {
    console.error("[v0] Error fetching transactions:", error)
    return NextResponse.json({ error: "Failed to fetch transactions" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, amount, description, date } = body

    if (!type || !amount || !description) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (type !== "depot" && type !== "retrait") {
      return NextResponse.json({ error: "Type must be depot or retrait" }, { status: 400 })
    }

    if (amount <= 0) {
      return NextResponse.json({ error: "Amount must be positive" }, { status: 400 })
    }

    const transactionDate = date ? new Date(date) : new Date()

    const result = await sql`
      INSERT INTO transactions (type, amount, description, date)
      VALUES (${type}, ${amount}, ${description}, ${transactionDate})
      RETURNING *
    `

    return NextResponse.json({ transaction: result[0] }, { status: 201 })
  } catch (error) {
    console.error("[v0] Error creating transaction:", error)
    return NextResponse.json({ error: "Failed to create transaction" }, { status: 500 })
  }
}
