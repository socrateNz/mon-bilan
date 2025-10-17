"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import { StatsCards } from "@/components/stats-cards"
import { TransactionChart } from "@/components/transaction-chart"
import { TransactionList } from "@/components/transaction-list"
import { PeriodFilter } from "@/components/period-filter"
import { Skeleton } from "@/components/ui/skeleton"
import { Toaster } from "@/components/ui/sonner"

interface Stats {
  totalBalance: number
  totalDepots: number
  totalRetraits: number
  transactionCount: number
}

interface Transaction {
  id: number
  type: "depot" | "retrait"
  amount: number
  description: string
  date: string
}

interface ChartData {
  period: string
  depots: number
  retraits: number
}

export default function DashboardPage() {
  const [period, setPeriod] = useState("month")
  const [stats, setStats] = useState<Stats | null>(null)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [chartData, setChartData] = useState<ChartData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const fetchData = async () => {
    setIsLoading(true)
    try {
      const [statsRes, transactionsRes, chartRes] = await Promise.all([
        fetch(`/api/stats?period=${period}`),
        fetch(`/api/transactions?period=${period}`),
        fetch(`/api/charts?period=${period}`),
      ])

      const statsData = await statsRes.json()
      const transactionsData = await transactionsRes.json()
      const chartDataRes = await chartRes.json()

      setStats(statsData)
      setTransactions(transactionsData.transactions)
      setChartData(chartDataRes.data)
    } catch (error) {
      console.error("[v0] Error fetching dashboard data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [period])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-balance">Tableau de bord</h1>
            <p className="text-muted-foreground mt-1">Vue d'ensemble de vos finances</p>
          </div>

          <PeriodFilter value={period} onChange={setPeriod} />
        </div>

        <div className="space-y-8">
          {isLoading ? (
            <>
              <div className="grid gap-4 md:grid-cols-3">
                <Skeleton className="h-32" />
                <Skeleton className="h-32" />
                <Skeleton className="h-32" />
              </div>
              <Skeleton className="h-[400px]" />
              <Skeleton className="h-[300px]" />
            </>
          ) : (
            <>
              {stats && (
                <StatsCards
                  totalBalance={stats.totalBalance}
                  totalDepots={stats.totalDepots}
                  totalRetraits={stats.totalRetraits}
                />
              )}

              {chartData.length > 0 && <TransactionChart data={chartData} period={period} />}

              <TransactionList transactions={transactions.slice(0, 5)} onDelete={fetchData} />
            </>
          )}
        </div>
      </main>

      <Toaster />
    </div>
  )
}
