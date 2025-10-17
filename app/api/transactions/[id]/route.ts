import { sql } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)

    if (isNaN(id)) {
      return NextResponse.json({ error: "Invalid transaction ID" }, { status: 400 })
    }

    await sql`DELETE FROM transactions WHERE id = ${id}`

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error deleting transaction:", error)
    return NextResponse.json({ error: "Failed to delete transaction" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    const body = await request.json()
    const { type, amount, description, date } = body

    if (isNaN(id)) {
      return NextResponse.json({ error: "Invalid transaction ID" }, { status: 400 })
    }

    const result = await sql`
      UPDATE transactions 
      SET 
        type = COALESCE(${type}, type),
        amount = COALESCE(${amount}, amount),
        description = COALESCE(${description}, description),
        date = COALESCE(${date ? new Date(date) : null}, date)
      WHERE id = ${id}
      RETURNING *
    `

    if (result.length === 0) {
      return NextResponse.json({ error: "Transaction not found" }, { status: 404 })
    }

    return NextResponse.json({ transaction: result[0] })
  } catch (error) {
    console.error("[v0] Error updating transaction:", error)
    return NextResponse.json({ error: "Failed to update transaction" }, { status: 500 })
  }
}
