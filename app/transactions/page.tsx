"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import { TransactionList } from "@/components/transaction-list"
import { PeriodFilter } from "@/components/period-filter"
import { Skeleton } from "@/components/ui/skeleton"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Toaster } from "@/components/ui/sonner"

interface Transaction {
  id: number
  type: "depot" | "retrait"
  amount: number
  description: string
  date: string
}

export default function TransactionsPage() {
  const [period, setPeriod] = useState("all")
  const [type, setType] = useState("all")
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const fetchTransactions = async () => {
    setIsLoading(true)
    try {
      const params = new URLSearchParams()
      if (period !== "all") params.append("period", period)
      if (type !== "all") params.append("type", type)

      const response = await fetch(`/api/transactions?${params.toString()}`)
      const data = await response.json()
      setTransactions(data.transactions)
    } catch (error) {
      console.error("[v0] Error fetching transactions:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchTransactions()
  }, [period, type])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-balance">Toutes les Transactions</h1>
          <p className="text-muted-foreground mt-1">Historique complet de vos opérations</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="space-y-2">
            <Label>Période</Label>
            <PeriodFilter value={period} onChange={setPeriod} />
          </div>

          <div className="space-y-2">
            <Label>Type</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous</SelectItem>
                <SelectItem value="depot">Dépôts</SelectItem>
                <SelectItem value="retrait">Retraits</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {isLoading ? (
          <Skeleton className="h-[500px]" />
        ) : (
          <TransactionList transactions={transactions} onDelete={fetchTransactions} />
        )}
      </main>

      <Toaster />
    </div>
  )
}
