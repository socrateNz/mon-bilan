import { neon } from "@neondatabase/serverless"

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is not set")
}

export const sql = neon(process.env.DATABASE_URL)

export interface Transaction {
  id: number
  type: "depot" | "retrait"
  amount: number
  description: string
  date: string
  created_at: string
}

export interface TransactionStats {
  totalBalance: number
  totalDepots: number
  totalRetraits: number
  transactionCount: number
}
